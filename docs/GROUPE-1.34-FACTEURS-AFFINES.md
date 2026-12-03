# Groupe 1.34 — Facteurs affines communs non monomiaux

## Objectif
Étendre la détection de facteurs communs au-delà de x et y, notamment aux droites obliques ax+by+c=0.

## 15 éléments réalisés
1. Extraction des coefficients quadratiques et affines.
2. Calcul du discriminant en considérant un axe comme variable principale.
3. Vérification que le discriminant est un carré affine réel.
4. Construction des deux facteurs linéaires candidats.
5. Répétition dans l'autre orientation.
6. Normalisation des coefficients des facteurs.
7. Comparaison des facteurs des deux polynômes.
8. Détection de facteurs obliques non monomiaux.
9. Conservation des coefficients du facteur.
10. Restitution d'une équation affine commune.
11. Description de la composante de solutions.
12. Détection numérique avec tolérance.
13. Propagation au résolveur de systèmes.
14. Intégration dans le pipeline et le contexte JSON.
15. Tests et documentation des limites.

## Limites
Cette factorisation est limitée aux polynômes bivariés réels de degré total au plus deux, dont le discriminant est un carré affine réel. Elle ne constitue pas un factoriseur polynomial général. Les intersections isolées éventuelles des cofacteurs ne sont pas calculées.

## Tests
- 15 tests moteur.
- 10 tests résolveur.
- 6 tests pipeline.
- Validation CI réussie : [workflow 47160208524](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47160208524) — 2 075 tests réussis, 0 échec.
- Aucun APK compilé.
