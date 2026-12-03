# Groupe 1.37 — Factorisation polynomiale multivariée

## Objectif
Décomposer certains polynômes réels à deux variables en facteurs monomiaux et affines, avec une reconstruction contrôlée.

## 15 éléments réalisés
1. Lecture d'une équation à exactement deux variables.
2. Conservation de l'équation source.
3. Conversion de l'AST en polynôme bivarié creux.
4. Addition de polynômes creux.
5. Soustraction de polynômes creux.
6. Multiplication polynomiale avec contrôle du degré.
7. Gestion des puissances entières non négatives.
8. Refus des fonctions non polynomiales.
9. Refus des symboles d'unités ambigus.
10. Calcul des exposants minimaux communs.
11. Extraction d'un facteur monomial commun.
12. Génération bornée de candidats affines entiers normalisés.
13. Division polynomiale selon l'axe de pivot disponible.
14. Extraction répétée et conservation du reste.
15. Reconstruction et comparaison des coefficients.

## Limites
Le moteur accepte exactement deux variables et un degré total maximal de six. Les coefficients des facteurs affines candidats sont des entiers normalisés bornés par quatre. Il ne recherche pas les facteurs non affines, les facteurs complexes ni les facteurs irrationnels non couverts par cette recherche bornée. Un reste non factorisé n'est pas déclaré irréductible.

## Tests
- 60 tests moteur.
- 8 tests d'intégration pipeline.
- Validation CI réussie : [workflow 47180219887](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47180219887) — 2 211 tests réussis, 0 échec.
- Aucun APK compilé.
