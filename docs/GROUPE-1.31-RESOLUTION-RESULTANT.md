# Groupe 1.31 — Résolution par racines du résultant et substitution arrière

## Objectif
Compléter le calcul du résultant du groupe 1.30 par une résolution numérique contrôlée des racines réelles, puis reconstruire les deux inconnues et vérifier chaque couple dans les équations originales.

## Fonctions ajoutées
1. Isolation des racines réelles de degré 1 à 4.
2. Gestion des racines multiples par recherche des points critiques.
3. Borne de Cauchy pour limiter l'intervalle de recherche.
4. Dichotomie sur les intervalles où le signe change.
5. Détection des polynômes constants et identiquement nuls.
6. Substitution de chaque racine dans les équations sources.
7. Construction des polynômes de degré au plus deux dans l'inconnue éliminée.
8. Résolution des équations linéaires et quadratiques résultantes.
9. Reconstruction des couples d'inconnues.
10. Évaluation des deux membres de chaque équation avec le moteur numérique local.
11. Vérification des deux équations avec tolérance relative.
12. Rejet des candidats non vérifiés.
13. Déduplication des solutions numériques.
14. Détection des systèmes sans racine réelle du résultant.
15. Signalement des cas où la substitution laisse une famille dégénérée.
16. Conservation du résultant et des racines isolées dans la sortie.
17. Intégration au pipeline, au contexte JSON et au chargement de l'application.
18. Aucun `eval` ni moteur d'IA externe.

## Domaine et limites
Deux équations, deux inconnues, coefficients numériques réels et degré total au plus deux par équation. Les racines du résultant sont isolées numériquement jusqu'au degré quatre. Les solutions sont approchées et doivent satisfaire les deux équations selon une tolérance. Les composantes communes, familles infinies et cas dégénérés demandent une classification algébrique plus complète. Les racines complexes et les polynômes de degré supérieur à quatre sont hors du domaine.

- Tests ciblés : 50.
- Tests d'intégration pipeline : 6.
- Aucun APK compilé.
- Validation CI réussie : [workflow 46459579455](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46459579455) — 1 982 tests réussis, 0 échec.
