# DemoBank Mobile (Version Expo Go)

Portage React Native / Expo Go de l'application fictive **DemoBank Mobile (PFA-21 EMSI)**.

## Lancement sur Expo Go

1. Ouvrir un terminal dans le dossier `demobank-expo/`
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Démarrer Expo :
   ```bash
   npx expo start
   ```
   *(ou `npx expo start --tunnel` si le téléphone n'est pas sur le même réseau local)*
4. Scanner le QR code avec l'application **Expo Go** sur votre téléphone.

## Identifiants de démonstration
- **Identifiant** : `demo`
- **Mot de passe** : `demo1234`

## Audit statique Android — Sprint 4

Exécuter les tests Python :

```bash
python -m unittest discover -s tests -p "test_*.py" -v
```

Auditer la variante permissive :

```bash
python audit.py manifests/avant/AndroidManifest.xml
```

Auditer la variante corrigée :

```bash
python audit.py manifests/apres/AndroidManifest.xml
```

Comparer les deux variantes :

```bash
python audit.py manifests/avant/AndroidManifest.xml --compare manifests/apres/AndroidManifest.xml --json
```

Codes de sortie :

- `0` : tous les contrôles passent ;
- `1` : au moins un constat FAIL ;
- `2` : manifeste absent ou XML invalide.

## Recette Sprint 5

Exécuter l’ensemble des tests et produire la comparaison JSON :

```bash
python run_audit_suite.py
```

Rapport de recette : [docs/rapport_recette_sprint5.md](docs/rapport_recette_sprint5.md)

## Sprint 6 — Documentation et soutenance

Rapport d'audit :

- [docs/rapport_audit_sprint6.md](docs/rapport_audit_sprint6.md)
- [docs/guide_soutenance.md](docs/guide_soutenance.md)

Test à froid complet :

```bash
python -m unittest discover -s tests -p "test_*.py" -v
python audit.py manifests/apres/AndroidManifest.xml
python audit.py manifests/avant/AndroidManifest.xml --compare manifests/apres/AndroidManifest.xml --json
```
