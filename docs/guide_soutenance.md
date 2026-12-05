# Guide de démonstration — Sprint 6

## Objectif

Présenter l'audit statique des quatre contrôles Android et démontrer l'évolution du constat C2.

## Démonstration en 6 étapes

1. Montrer la structure du dépôt et les deux manifestes.
2. Exécuter la suite complète.
3. Auditer le manifeste avant.
4. Expliquer C2 en FAIL et le lien profond.
5. Auditer le manifeste après.
6. Montrer C2 en PASS et la sortie JSON comparée.

## Questions croisées à préparer

- Pourquoi C1 reste PASS alors que l'application utilise des notifications ?
- Pourquoi C2 est ciblé uniquement sur un lien profond interne ?
- Pourquoi C3 vérifie allowBackup et debuggable ?
- Pourquoi C4 vérifie usesCleartextTraffic ?
- Pourquoi le script retourne 0, 1 ou 2 ?
- Comment le parseur évite les DTD et les entités externes ?
- Quelle est la différence entre contrôle statique et test dynamique ?

## Commandes

```bash
python -m unittest discover -s tests -p "test_*.py" -v
python audit.py manifests/avant/AndroidManifest.xml
python audit.py manifests/apres/AndroidManifest.xml
python audit.py manifests/avant/AndroidManifest.xml --compare manifests/apres/AndroidManifest.xml --json
python run_audit_suite.py
```
