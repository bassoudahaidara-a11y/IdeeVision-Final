# Groupe 1.32 — Certification numérique des solutions polynomiales

## Objectif
Renforcer la fiabilité des systèmes polynomiaux résolus par résultant, sans présenter une approximation numérique comme une preuve exacte.

## Travaux réalisés
- Résidu absolu et relatif pour chaque équation source.
- Tolérance relative explicite de 1e-7 et contrôle des évaluations finies.
- Classement des contrôles en précision haute, acceptable ou rejetée.
- Certificat par couple : équations vérifiées, résidus maximal absolu et relatif, tolérance et valeurs finies.
- Synthèse globale : nombre de solutions certifiées, catégories de précision, résidu relatif maximal.
- Résidu polynomial du résultant exposé pour chaque racine isolée.
- Intégration du certificat dans le pipeline et dans le contexte JSON.

## Fichiers
- `app/src/main/assets/understanding/polynomial-system-solver-v1.js`
- `tests/polynomial-system-solver-v1.test.js`
- `app/src/main/assets/understanding/understanding-pipeline-v1.js`
- `tests/understanding-pipeline-v1.test.js`

## Tests
- 20 tests ciblés ajoutés.
- 6 tests d'intégration pipeline ajoutés.
- Validation CI réussie : [workflow 47157915193](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47157915193) — 2 008 tests réussis, 0 échec.
- APK : non compilé.

## Limite scientifique
Le certificat est un contrôle numérique basé sur une tolérance et des évaluations flottantes. Il améliore la traçabilité et la détection des erreurs, mais ne constitue pas une preuve algébrique exacte ni une garantie universelle d'exactitude.
