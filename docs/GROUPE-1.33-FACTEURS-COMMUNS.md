# Groupe 1.33 — Détection des facteurs polynomiaux communs

## Objectif
Reconnaître des facteurs communs simples dans deux polynômes bivariés et décrire prudemment les familles de solutions correspondantes.

## 20 éléments réalisés
1. Recherche du plus petit exposant commun de la première variable.
2. Recherche du plus petit exposant commun de la seconde variable.
3. Détection d'un facteur monomial commun.
4. Détection d'un facteur x.
5. Détection d'un facteur y.
6. Détection d'un facteur produit xy.
7. Conservation des puissances communes.
8. Description de chaque composante où un facteur s'annule.
9. Signalement d'un ensemble de solutions de dimension positive.
10. Détection de deux polynômes proportionnels.
11. Calcul du rapport de proportionnalité.
12. Reconnaissance du même ensemble de zéros.
13. Conservation des deux équations sources.
14. Distinction entre facteur commun et système sans facteur commun.
15. Transmission du statut au résolveur.
16. Refus de fabriquer des solutions ponctuelles.
17. Signalement des intersections résiduelles non calculées.
18. Intégration dans les étapes du pipeline.
19. Conservation des données dans le contexte JSON.
20. Diagnostics et limites documentés.

## Limites
Les facteurs communs généraux non monomiaux (par exemple une droite oblique) ne sont pas encore factorisés. Quand un facteur commun crée une composante continue, les intersections isolées supplémentaires des cofacteurs ne sont pas encore calculées. Le moteur signale donc la famille connue sans prétendre fournir l'ensemble complet des solutions.

## Fichiers modifiés
- `app/src/main/assets/understanding/polynomial-resultant-engine-v1.js`
- `app/src/main/assets/understanding/polynomial-system-solver-v1.js`
- `tests/polynomial-resultant-engine-v1.test.js`
- `tests/polynomial-system-solver-v1.test.js`
- `app/src/main/assets/understanding/understanding-pipeline-v1.js`
- `tests/understanding-pipeline-v1.test.js`
- `docs/PROGRESSION-ETAPE-1.md`

## Tests et compilation
- 20 tests ciblés du moteur de résultant.
- 10 tests ciblés du résolveur.
- 6 tests d'intégration pipeline.
- CI réussie : [workflow 47159230153](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47159230153) — 2 044 tests réussis, 0 échec.
- Aucun APK compilé.
