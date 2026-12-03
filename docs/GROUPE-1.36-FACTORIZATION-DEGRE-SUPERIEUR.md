# Groupe 1.36 — Factorisation univariée de degré supérieur

## Objectif
Ajouter une capacité de factorisation de polynômes univariés de degré supérieur à deux, sans prétendre résoudre tous les cas algébriques.

## 15 éléments livrés
1. Analyse d'une équation polynomiale à une inconnue.
2. Conversion de l'arbre syntaxique en coefficients ascendants.
3. Gestion des additions et soustractions.
4. Gestion de la multiplication polynomiale bornée.
5. Gestion des puissances entières jusqu'au degré huit.
6. Refus des fonctions et expressions non polynomiales.
7. Détection des symboles d'unités ambigus.
8. Recherche bornée des racines rationnelles.
9. Normalisation des candidats rationnels.
10. Vérification des racines par évaluation numérique.
11. Division synthétique avec contrôle du reste.
12. Détection des racines répétées.
13. Résolution du reste quadratique réel par discriminant.
14. Vérification de reconstruction des coefficients.
15. Transmission au pipeline, au contexte JSON et à l'application.

## Limites
La recherche rationnelle est bornée aux numérateurs et dénominateurs de valeur absolue ou de taille au plus 100. Le reste quadratique est factorisé sur les réels. Les facteurs irrationnels de degré supérieur à deux et les facteurs complexes ne sont pas décomposés. L'absence de facteur trouvé n'est pas une preuve d'irréductibilité.

## Tests
- 25 tests moteur.
- 6 tests pipeline.
- Validation CI réussie : [workflow 47163012803](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47163012803) — 2 143 tests réussis, 0 échec.
- Aucun APK compilé.
