# Groupe 1.35 — Décomposition des quadratiques en facteurs affines

## Objectif
Factoriser séparément chaque polynôme quadratique bivarié en facteurs affines réels, puis vérifier la reconstruction des coefficients.

## 15 éléments réalisés
1. Analyse séparée de chacune des deux équations.
2. Extraction des six coefficients quadratiques et affines.
3. Recherche de facteurs candidats dans la première orientation.
4. Recherche complémentaire dans l'orientation inversée.
5. Normalisation des facteurs candidats.
6. Calcul du cofacteur complémentaire.
7. Vérification des six coefficients reconstruits.
8. Contrôle numérique avec tolérance relative.
9. Détection des facteurs réels vérifiés.
10. Conservation des coefficients des deux facteurs.
11. Restitution de leur expression lisible.
12. Statut distinct pour les polynômes non quadratiques.
13. Statut prudent lorsqu'aucun facteur affine réel n'est vérifié.
14. Propagation au résolveur et au pipeline.
15. Sérialisation et tests de non-régression.

## Limites
Le moteur ne prétend pas réaliser une factorisation polynomiale générale. Il recherche deux facteurs affines réels dans les polynômes bivariés de degré total deux et n'accepte un résultat que si la reconstruction des coefficients est vérifiée. L'absence de facteur détecté ne constitue pas une preuve générale d'irréductibilité.

## Tests
- 20 tests ciblés moteur.
- 8 tests résolveur.
- 8 tests pipeline.
- Validation CI réussie : [workflow 47161297751](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47161297751) — 2 112 tests réussis, 0 échec.
- Aucun APK compilé.
