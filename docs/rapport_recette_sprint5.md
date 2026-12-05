# Rapport de recette — Sprint 5

## Périmètre

La recette vérifie uniquement le paramètre C2 ciblé :
`TransferActivity` avec lien profond et `android:exported="true"`.

Les contrôles C1, C3 et C4 restent conformes dans les deux variantes.

## Tests d’acceptation

| ID | Cas | Résultat attendu | Résultat |
|---|---|---|---|
| T1 | Auditer `manifests/avant/AndroidManifest.xml` | C2 = FAIL | Validé |
| T2 | Auditer `manifests/apres/AndroidManifest.xml` | C2 = PASS | Validé |
| T3 | Comparer les deux variantes en JSON | C2 passe de FAIL à PASS | Validé |

## Commande de recette

```bash
python run_audit_suite.py
```

## Résultat

- Les tests unitaires et d’acceptation sont exécutables localement.
- La variante avant expose `TransferActivity`.
- La variante après utilise `android:exported="false"` et supprime le lien profond.
- Le constat C2 évolue correctement après correction.
