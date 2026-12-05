# Rapport d'audit — DemoBank Mobile

## Cible

- Projet : DemoBank Mobile PFA-21
- Nature : application bancaire fictive Expo / React Native
- Fichier audité : manifestes XML de démonstration
- Périmètre : quatre contrôles C1 à C4
- Date : Sprint 6

## Synthèse

| Contrôle | Avant | Après | Remédiation |
|---|---|---|---|
| C1 Permissions sensibles | PASS | PASS | Aucune permission interdite déclarée |
| C2 Composants exportés | FAIL | PASS | TransferActivity : exported=false, lien profond supprimé |
| C3 Sauvegarde/débogage | PASS | PASS | allowBackup=false, debuggable=false |
| C4 Sécurité réseau | PASS | PASS | usesCleartextTraffic=false |

## Constats

### C2 — Composante externe exposée

- Sévérité : élevée
- Manifestation : `TransferActivity` avec `android:exported="true"` et filtre BROWSABLE
- Référence : CWE-926 — Improper Export of Android Application Components
- Référence mobile : OWASP MASVS-PLATFORM
- Risque : lancement ou interaction depuis une source externe
- Remédiation : `android:exported="false"` et suppression du lien profond non nécessaire

## Résultat

La comparaison avant/après démontre que le seul constat C2 passe de FAIL à PASS.
Les contrôles C1, C3 et C4 restent conformes dans les deux variantes.
Les résultats sont reproductibles par un tiers grâce au script, aux manifestes et aux tests inclus dans le dépôt.

## Limites

Cet audit porte sur les manifestes de démonstration fournis. Il ne remplace pas une analyse
MobSF complète, une analyse dynamique sur appareil ou une revue du code natif complet.

## Preuves

- Script : `audit.py`
- Tests : `tests/test_audit.py`, `tests/test_sprint5.py`
- Recette : `docs/rapport_recette_sprint5.md`
- Grille : `docs/grille_controles.md`
