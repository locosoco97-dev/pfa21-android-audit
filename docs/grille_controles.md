# Grille des contrôles Sprint 2

| ID | Contrôle | Critère PASS | Critère FAIL | Référence |
|---|---|---|---|---|
| C1 | Permissions sensibles | aucune permission excessive déclarée | permission READ_SMS, READ_CONTACTS, stockage externe ou SYSTEM_ALERT_WINDOW présente | OWASP MASVS-STORAGE / CWE-250 |
| C2 | Composants exportés | aucun composant interne exposé avec lien profond | TransferActivity exportée avec intent-filter BROWSABLE | CWE-926 / MASVS-PLATFORM |
| C3 | Sauvegarde et débogage | allowBackup=false et debuggable=false | allowBackup=true ou debuggable=true | CWE-312 / MASVS-STORAGE |
| C4 | Sécurité réseau | usesCleartextTraffic=false | trafic clair autorisé explicitement ou via configuration réseau | CWE-319 / MASVS-NETWORK |

## Manifestes

- `manifests/avant/AndroidManifest.xml` : variante permissive, TransferActivity exportée avec lien profond.
- `manifests/apres/AndroidManifest.xml` : même application, TransferActivity non exportée et lien profond supprimé.

Seul le paramètre C2 volontairement ciblé doit changer entre les deux variantes.
