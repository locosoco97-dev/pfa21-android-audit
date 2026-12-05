import argparse
import json
import sys
from pathlib import Path
from xml.etree import ElementTree

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8")

ANDROID = "http://schemas.android.com/apk/res/android"

SENSITIVE_PERMISSIONS = {
    "android.permission.READ_CONTACTS",
    "android.permission.READ_SMS",
    "android.permission.RECEIVE_SMS",
    "android.permission.READ_EXTERNAL_STORAGE",
    "android.permission.WRITE_EXTERNAL_STORAGE",
    "android.permission.SYSTEM_ALERT_WINDOW",
}


def android_name(node, attribute):
    return node.attrib.get(f"{{{ANDROID}}}{attribute}")


def load_manifest(path):
    manifest_path = Path(path)
    if not manifest_path.is_file():
        raise AuditError(f"Fichier introuvable : {manifest_path}")

    data = manifest_path.read_text(encoding="utf-8")
    if "<!DOCTYPE" in data.upper() or "<!ENTITY" in data.upper():
        raise AuditError("DTD ou entité XML interdite")

    try:
        return ElementTree.fromstring(data)
    except ElementTree.ParseError as exc:
        raise AuditError(f"XML invalide : {exc}") from exc


class AuditError(Exception):
    pass


def control_permissions(root):
    found = {
        android_name(permission, "name")
        for permission in root.findall("./uses-permission")
        if android_name(permission, "name")
    }
    excessive = sorted(found & SENSITIVE_PERMISSIONS)
    if excessive:
        return "FAIL", f"Permissions sensibles non justifiées : {', '.join(excessive)}"
    return "PASS", "Aucune permission sensible interdite déclarée"


def control_components(root):
    findings = []
    for tag in ("activity", "activity-alias", "service", "receiver", "provider"):
        for component in root.findall(f"./application/{tag}"):
            name = android_name(component, "name") or "<sans nom>"
            exported = android_name(component, "exported")
            deep_link = any(
                android_name(category, "name") == "android.intent.category.BROWSABLE"
                for intent in component.findall("./intent-filter")
                for category in intent.findall("./category")
            )
            if exported == "true" and ("TransferActivity" in name or deep_link):
                findings.append(f"{tag} {name} exporté avec lien profond")
    if findings:
        return "FAIL", "; ".join(findings)
    return "PASS", "Aucun composant interne exporté avec lien profond"


def control_backup_debug(root):
    application = root.find("./application")
    if application is None:
        return "FAIL", "Balise <application> absente"
    allow_backup = android_name(application, "allowBackup")
    debuggable = android_name(application, "debuggable")
    findings = []
    if allow_backup != "false":
        findings.append("allowBackup doit être false")
    if debuggable not in (None, "false"):
        findings.append("debuggable doit être false")
    if findings:
        return "FAIL", "; ".join(findings)
    return "PASS", "Sauvegarde désactivée et débogage désactivé"


def control_network(root):
    application = root.find("./application")
    if application is None:
        return "FAIL", "Balise <application> absente"
    cleartext = android_name(application, "usesCleartextTraffic")
    if cleartext == "true":
        return "FAIL", "usesCleartextTraffic=true"

    network_config = application.find("./network-security-config")
    if network_config is not None:
        cleartext_config = android_name(network_config, "usesCleartextTraffic")
        if cleartext_config == "true":
            return "FAIL", "Configuration réseau autorisant le trafic clair"
    return "PASS", "Trafic clair désactivé"


CONTROLS = [
    ("C1", "Permissions sensibles", control_permissions),
    ("C2", "Composants exportés et liens profonds", control_components),
    ("C3", "Sauvegarde et débogage", control_backup_debug),
    ("C4", "Sécurité réseau", control_network),
]


def audit(path):
    root = load_manifest(path)
    return [
        {"id": control_id, "name": name, "state": state, "justification": justification}
        for control_id, name, control in CONTROLS
        for state, justification in [control(root)]
    ]


def print_report(path, results):
    print(f"Audit de : {path}")
    for result in results:
        print(
            f"{result['id']} {result['name']} : "
            f"{result['state']} - {result['justification']}"
        )


def main():
    parser = argparse.ArgumentParser(description="Audit statique du manifeste Android")
    parser.add_argument("manifest", help="Chemin vers AndroidManifest.xml")
    parser.add_argument("--json", action="store_true", help="Afficher uniquement le JSON")
    parser.add_argument("--compare", help="Comparer avec un deuxième manifeste")
    args = parser.parse_args()

    try:
        results = audit(args.manifest)
        comparison = audit(args.compare) if args.compare else None
        if args.json:
            payload = {"manifest": args.manifest, "controls": results}
            if comparison is not None:
                payload["compare"] = {"manifest": args.compare, "controls": comparison}
            print(json.dumps(payload, ensure_ascii=False, indent=2))
        else:
            print_report(args.manifest, results)
            if comparison is not None:
                print_report(args.compare, comparison)
    except AuditError as exc:
        print(f"ERREUR: {exc}", file=sys.stderr)
        return 2

    has_failure = any(result["state"] == "FAIL" for result in results)
    if comparison is not None:
        has_failure = has_failure or any(
            result["state"] == "FAIL" for result in comparison
        )
    return 1 if has_failure else 0


if __name__ == "__main__":
    sys.exit(main())
