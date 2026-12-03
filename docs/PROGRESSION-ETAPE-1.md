# Progression — Étape 1 : Intelligence propre

## Règle de compilation
Aucun APK n'est compilé pendant le développement des groupes de l'étape 1.
Les commits déclenchent uniquement la vérification de syntaxe JavaScript et les tests automatisés.
La compilation APK sera réactivée uniquement après validation complète de l'étape 1.

## Groupes

| Groupe | Sujet | État |
|---|---|---|
| 1.1 | Fondations de compréhension du français | Module local chargé dans l'application et raccordé au pipeline ; couverture linguistique à élargir |
| 1.2 | Analyse grammaticale et sémantique initiale | Module local chargé dans l'application et raccordé au pipeline ; analyse encore heuristique |
| 1.3 | Compréhension des intentions | Version locale v0.3 chargée dans l'application et raccordée au pipeline ; 40 tests ciblés ; couverture et ambiguïtés à approfondir |
| 1.4 | Reconnaissance et représentation des objets | Version v1 intégrée au pipeline ; 25 tests ciblés ; validation globale réussie (493 tests, 0 échec) ; enrichissements possibles ultérieurement |
| 1.5 | Reconnaissance des actions | Version v1 intégrée au pipeline ; 30 tests ciblés ; validation globale réussie (529 tests, 0 échec) ; couverture linguistique à approfondir |
| 1.6 | Relations entre objets et actions | Graphe descriptif v1 intégré au pipeline ; 25 tests ciblés ; validation globale réussie (559 tests, 0 échec) ; couverture des relations à approfondir |
| 1.7 | Résolution des références et identités | Résolveur prudent v1 intégré au pipeline ; 26 tests ciblés ; validation globale réussie (590 tests, 0 échec) ; résolution à approfondir |
| 1.18 | Vecteurs, matrices et opérations matricielles | Module v1 intégré au pipeline et chargé dans l’application ; 52 tests ciblés ; validation globale réussie (1029 tests, 0 échec) ; aucune opération numérique effectuée |
| 1.19 | Compréhension symbolique des fonctions | Module v1 intégré au pipeline et chargé dans l’application ; 60 tests ciblés ; validation globale réussie (1097 tests, 0 échec) ; aucun calcul de fonction ni tracé de graphe |

## Dernière vérification
- Branche : `idee-vision-etape-1-intelligence`
- Commit : `8829df50302cf0d3956db428b49c86faa522db88`
- Workflow : [GitHub Actions](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45958714189)
- Résultat : 404 tests réussis, 0 échec.
- APK : non compilé, conformément à la règle du projet.

## Limites à respecter
Les rôles grammaticaux sujet/complément sont encore des hypothèses heuristiques. Les pronoms non résolus et les formulations ambiguës doivent rester signalés. Aucun résultat de cette étape ne doit être présenté comme une compréhension générale parfaite.


## Groupe 1.3 — première livraison
- Module : `app/src/main/assets/understanding/intent-understanding-v1.js`
- Tests ciblés : `tests/intent-understanding-v1.test.js` (30 tests)
- Documentation : `docs/GROUPE-1.3-INTENTIONS.md`
- Capacités : question, instruction, description, explication, comparaison, création, modification, suppression, simulation demandée, mesure, traduction, résumé, planification et vérification ; extraction initiale des contraintes et formats.
- Vérification GitHub Actions : 434 tests réussis, 0 échec (workflow 45960084339).
- Limite : règles lexicales initiales ; les intentions détectées restent candidates. Aucune loi physique n'est appliquée.


## Groupe 1.3 — renforcement v0.3
- Détection des intentions répétées, polarité négative et marqueurs d'ordre.
- Positions des phrases corrigées et conservées.
- Fonction de raccordement contrôlé aux analyses linguistiques des groupes 1.1 et 1.2, avec contrôle de concordance de la phrase source.
- Tests ciblés : 40 ; workflow : [45965139627](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45965139627), toutes les étapes réussies.
- L'intégration à l'interface de l'application reste à faire. Le groupe 1.3 n'est donc pas déclaré définitivement terminé.


## Pipeline local des groupes 1.1 à 1.3
- Fichier : `app/src/main/assets/understanding/understanding-pipeline-v1.js`.
- Tests : `tests/understanding-pipeline-v1.test.js` (20 tests).
- L'application charge les quatre modules de compréhension et exécute le pipeline au début de `start()`.
- La représentation locale rassemble objets, actions, relations, quantités, groupes nominaux, prédicats, pronoms, intentions, contraintes et formats.
- Le contexte structuré est transmis à l'étape existante de préparation de scène.
- Vérification : [workflow 45965448342](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45965448342) — 464 tests réussis, 0 échec.
- Limite importante : le pipeline est local, mais le reste du flux de génération de scène utilise encore Groq et Three.js CDN. L'application complète n'est donc pas encore hors ligne. Ces dépendances seront traitées séparément, sans les confondre avec le moteur de compréhension.
- Aucun APK compilé.


## Groupe 1.4 — première implémentation
- Module : `app/src/main/assets/understanding/object-model-v1.js`.
- Tests ciblés : `tests/object-model-v1.test.js` (25 tests).
- Documentation : `docs/GROUPE-1.4-OBJETS.md`.
- Le pipeline expose désormais les objets descriptifs dans `representation.objectModels` et le contexte JSON transmis à la suite du flux.
- Les informations conservées comprennent catégorie candidate, occurrences, couleurs, formes, matériaux explicitement marqués, dimensions, autres quantités, états, relations et preuves textuelles.
- Limites : association heuristique des propriétés, identité interphrases non résolue, vocabulaire incomplet. Aucune géométrie 3D ni physique n'est déduite.
- Vérification : [workflow 45965959735](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45965959735) — 493 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.5 — première implémentation
- Module : `app/src/main/assets/understanding/action-model-v1.js`.
- Tests ciblés : `tests/action-model-v1.test.js` (30 tests).
- Documentation : `docs/GROUPE-1.5-ACTIONS.md`.
- Intégration au pipeline : `representation.actionModels`, `representation.actionSequence` et contexte JSON.
- Capacités : classification prudente, polarité, rôles grammaticaux candidats, compléments, conditions, ordre textuel et connecteurs temporels.
- Limites : lexique incomplet, rôles heuristiques, aucune causalité ou physique calculée.
- Vérification : [workflow 45966384650](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45966384650) — 529 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.6 — première implémentation
- Module : `app/src/main/assets/understanding/relation-graph-v1.js`.
- Tests ciblés : `tests/relation-graph-v1.test.js` (25 tests).
- Documentation : `docs/GROUPE-1.6-RELATIONS.md`.
- Intégration : `representation.relationGraph`, avec nœuds objets/actions, arêtes spatiales, liens acteur/action/objet candidats et marqueurs temporels.
- Limites : relations spatiales héritées de règles lexicales, rôles candidats, résolution interphrases incomplète ; aucune causalité ni physique.
- Vérification de l'intégration : [workflow 45970892940](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45970892940) — 559 tests réussis, 0 échec. Une dernière vérification sera effectuée après nettoyage des tests de diagnostic.
- APK non compilé.


## Groupe 1.7 — première implémentation
- Module : `app/src/main/assets/understanding/reference-resolver-v1.js`.
- Tests ciblés : `tests/reference-resolver-v1.test.js` (26 tests).
- Documentation : `docs/GROUPE-1.7-REFERENCES.md`.
- Intégration : `representation.referenceResolution`, avec mentions, pronoms, clitiques candidats, antécédents possibles et statuts résolus-candidats/ambigus/non résolus.
- Extension de vocabulaire : formes conjuguées de `prendre` reconnues par les modules français.
- Limites : résolution heuristique, genre/nombre incomplets, aucune identité ou propriété physique inventée.
- Vérification : [workflow 45971791289](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45971791289) — 590 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.8 — première implémentation
- Module : `app/src/main/assets/understanding/complex-clause-analyzer-v1.js`.
- Tests ciblés : `tests/complex-clause-analyzer-v1.test.js` (35 tests).
- Documentation : `docs/GROUPE-1.8-PHRASES-COMPLEXES.md`.
- Intégration : `representation.complexClauses`, `stages.complexClauses` et contexte JSON.
- Capacités : repérage de conditions, relations temporelles, simultanéité, causes et buts exprimés, concessions, coordination, négation connue et liens candidats entre propositions.
- Limites : découpage heuristique, dépendance aux verbes reconnus, aucune causalité ou conséquence physique déduite.
- Vérification : [workflow 45976362989](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45976362989) — 630 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.9 — première implémentation
- Module : `app/src/main/assets/understanding/logical-reasoner-v1.js`.
- Tests ciblés : `tests/logical-reasoner-v1.test.js` (35 tests).
- Documentation : `docs/GROUPE-1.9-RAISONNEMENT-LOGIQUE.md`.
- Intégration : `representation.logicalReasoning`, `stages.logicalReasoning` et contexte JSON.
- Capacités : conditions SI-ALORS, conditions nécessaires/suffisantes candidates, ET/OU, négation, arbres logiques, contradictions possibles et biconditionnels candidats.
- Limites : raisonnement symbolique initial, formulations limitées, aucune valeur de vérité ou loi physique inventée.
- Vérification : [workflow 45977060459](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45977060459) — 672 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.10 — première implémentation
- Module : `app/src/main/assets/understanding/reasoning-chain-engine-v1.js`.
- Tests ciblés : `tests/reasoning-chain-engine-v1.test.js` (30 tests).
- Documentation : `docs/GROUPE-1.10-CHAINAGE-LOGIQUE.md`.
- Intégration : `representation.reasoningChains`, `stages.reasoningChains` et contexte JSON.
- Capacités : chaînes de règles, liens textuels exacts, dépendances orientées, conclusions candidates, règles isolées et ponts possibles à confirmer.
- Limites : les paraphrases et pronoms ne sont pas encore résolus ; aucun fait ou lien causal n'est inventé.
- Vérification : [workflow 45977512671](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45977512671) — 707 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.11 — première implémentation
- Module : `knowledge-registry-v1.js`.
- Tests ciblés : 28 ; intégration du pipeline : 4 tests supplémentaires.
- Distingue affirmations textuelles, hypothèses, questions, inconnues, règles et inférences candidates.
- Ne vérifie pas la vérité des affirmations et n'ajoute aucune connaissance externe.
- Validation CI réussie : [workflow 45977991154](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45977991154) — 739 tests, 0 échec.
- APK non compilé.


## Groupe 1.12 — première implémentation
- Module : `evidence-trace-v1.js`.
- Tests ciblés : 28 ; tests d'intégration ajoutés : 4.
- Chaque élément de connaissance reçoit une trace de provenance, une preuve textuelle, une phrase source et un statut non vérifié/candidat.
- Aucune vérification externe n'est simulée ; aucune preuve de soutien n'est inventée.
- Validation CI réussie : [workflow 45978156979](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45978156979) — 771 tests, 0 échec.
- APK non compilé.


## Groupe 1.13 — compréhension et représentation du temps
- Module : `app/src/main/assets/understanding/time-model-v1.js`.
- Tests ciblés : 28 ; tests d'intégration pipeline : 4.
- Représente les temps relatifs, dates, heures, durées, répétitions, états temporels, événements et relations temporelles candidates.
- Les dates relatives restent non résolues sans date de référence ; aucun fuseau horaire ni déroulement réel n'est supposé.
- Validation CI : [workflow 45979420017](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45979415031) — 803 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.14 — première implémentation
- Module : `spatial-model-v1.js`.
- Tests ciblés : 30 ; tests d'intégration pipeline : 4.
- Représentation des relations spatiales, coordonnées, distances, orientations et directions explicitement écrites.
- Les points de vue et repères manquants restent non résolus ; aucune géométrie ni physique n'est inventée.
- Validation CI réussie : [workflow 45979846009](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45979846009) — 837 tests, 0 échec.
- APK non compilé.


## Groupe 1.15 — première implémentation
- Module : `quantity-model-v1.js`.
- Tests ciblés : 32 ; tests d'intégration pipeline : 4.
- Extraction de nombres, unités, plages, bornes, comparaisons, pourcentages et approximations.
- Aucune conversion d'unité ni validation physique ; les unités manquantes restent inconnues.
- Validation CI réussie : [workflow 45980383674](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45980383674) — 873 tests, 0 échec.
- APK non compilé.


## Groupe 1.16 — analyse symbolique des mathématiques
- Module : \`app/src/main/assets/understanding/math-expression-model-v1.js\`.
- Tests ciblés : 45 tests.
- Intégration au pipeline et au chargement de l'application : AST, variables, constantes, fonctions, opérateurs, priorités, groupes, fractions, puissances, racines, équations et inégalités.
- Le moteur conserve les preuves textuelles et les symboles inconnus ; il ne calcule ni ne résout les expressions.
- Validation globale réussie : [workflow 45997332746](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45997332746) — 922 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.17 — structures algébriques et systèmes
- Module : \`app/src/main/assets/understanding/algebraic-structures-v1.js\`.
- Tests ciblés : 45 tests.
- Intégration au pipeline : repérage des équations, inégalités, systèmes candidats, variables communes, formes polynomiales simples et degré syntaxique candidat.
- Le moteur ne résout ni les équations ni les systèmes et n'effectue aucun calcul numérique.
- Validation globale réussie : [workflow 45997727386](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45997727386) — 971 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.18 — première implémentation
- Module : \`app/src/main/assets/understanding/vector-matrix-model-v1.js\`.
- Tests ciblés : 52 tests ; intégration pipeline : 6 tests.
- Représentation des vecteurs (composantes, symboles et dimensions) et des matrices (lignes, colonnes, entrées et dimensions).
- Repérage candidat des additions, soustractions, multiplications, produits scalaire/vectoriel, transposées, normes, déterminants et inverses.
- Les entrées inconnues et preuves textuelles sont conservées ; les matrices irrégulières sont signalées.
- Aucune opération n'est calculée, aucune dimension n'est validée et aucun système n'est résolu.
- Validation globale réussie : [workflow 45998401591](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45998401591) — 1029 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.19 — première implémentation
- Module : \`app/src/main/assets/understanding/function-model-v1.js\`.
- Tests ciblés : 60 ; tests d'intégration pipeline : 8.
- Représentation des définitions de fonctions, domaines, images, compositions, inverses, intervalles, variations, limites, continuité et demandes de graphes.
- L'expression de chaque fonction est reliée au parseur mathématique symbolique existant.
- Aucune fonction n'est évaluée ; aucun domaine, ensemble image, limite ou graphe n'est calculé.
- Validation globale réussie : [workflow 45999437721](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/45999437721) — 1097 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.20 — première implémentation
- Moteur : \`app/src/main/assets/understanding/numeric-math-engine-v1.js\`.
- Tests ciblés : 60 ; tests d'intégration pipeline : 6.
- Calcul contrôlé des opérations arithmétiques, priorités, parenthèses, décimaux, fractions, puissances, racines, constantes et fonctions usuelles.
- Substitution uniquement des variables numériques explicitement fournies.
- Contrôles des divisions par zéro, domaines simples, valeurs non finies et précision.
- Le moteur parcourt un AST mathématique ; il n'utilise pas \`eval\` et n'exécute pas de code arbitraire.
- Les équations, inégalités, unités, matrices et simplifications symboliques générales ne sont pas encore calculées.
- Validation globale réussie : [workflow 46000047129](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46000047129) — 1 163 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.21 — première implémentation
- Moteur : \`app/src/main/assets/understanding/symbolic-algebra-engine-v1.js\`.
- Tests ciblés : 65 ; tests d'intégration pipeline : 6.
- Réduction de termes semblables, règles élémentaires, développement polynomial par distributivité, puissances entières limitées et factorisation par facteur monomial commun.
- Simplification de fractions à dénominateur numérique constant non nul.
- Source, AST, étapes de transformation et variables inconnues conservés.
- Les équations et inégalités ne sont pas résolues ; les fractions rationnelles symboliques et les restrictions de domaine avancées restent à traiter.
- Validation globale réussie : [workflow 46000721925](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46000721925) — 1 234 tests réussis, 0 échec.
- APK non compilé.


## Groupe 1.22 — résolution contrôlée des équations
- Module : `app/src/main/assets/understanding/equation-solver-v1.js`.
- Tests : `tests/equation-solver-v1.test.js` et intégration pipeline.
- Équations linéaires et quadratiques, discriminant, racines réelles vérifiées par substitution, fractions à dénominateur numérique non nul, systèmes linéaires carrés jusqu'à trois inconnues par élimination de Gauss.
- Limites : pas de racines complexes ni de systèmes non linéaires ; symboles d'unités ambigus refusés.
- Validation CI réussie : [workflow 46002406886](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46002406886) — 1305 tests réussis, 0 échec. Tests ciblés du résolveur : 67 ; tests d’intégration du pipeline ajoutés : 4.
- APK non compilé.


## Groupe 1.23 — résolution des inéquations
- Module : `app/src/main/assets/understanding/inequality-solver-v1.js`.
- Tests ciblés : `tests/inequality-solver-v1.test.js` ; intégration pipeline : quatre tests supplémentaires.
- Inégalités linéaires et quadratiques d'une variable, opérateurs stricts et larges, étude de signe, racines critiques et représentation en intervalles.
- Limites : degré maximal deux, une variable, racines réelles ; systèmes d'inéquations et dénominateurs polynomiaux refusés.
- Validation CI réussie : [workflow 46004514117](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46004514117) — 1400 tests, 0 échec. Tests ciblés : 92 ; intégration pipeline : 4 tests supplémentaires.
- APK non compilé.


## Groupe 1.24 — systèmes d'inéquations et combinaison de contraintes
- Module : `app/src/main/assets/understanding/inequality-system-solver-v1.js`.
- Tests ciblés : `tests/inequality-system-solver-v1.test.js` ; tests d'intégration ajoutés à `tests/understanding-pipeline-v1.test.js`.
- Analyse de contraintes séparées par lignes, points-virgules ou connecteurs français « et », « et aussi », « simultanément » et « ou ».
- Réutilisation du résolveur individuel des inéquations linéaires et quadratiques ; intersection pour les conjonctions et union pour les disjonctions.
- Gestion des bornes ouvertes/fermées, des intervalles disjoints, des points isolés, de l'ensemble vide et de l'ensemble des réels.
- Préservation des sources et de l'ordre des contraintes ; vérification de la variable commune.
- Refus explicite des systèmes multi-variables, des connecteurs mixtes sans parenthèses et des contraintes individuelles non prises en charge.
- Intégration au pipeline dans `representation.inequalitySystemSolver`, `stages.inequalitySystemSolver` et le contexte JSON ; script chargé dans l'application.
- Validation CI réussie : [workflow 46006235547](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46006235547) — 1 508 tests réussis, 0 échec. Tests ciblés du résolveur : 102 (60 cas paramétrés et 42 tests directs) ; intégration pipeline : 7 tests supplémentaires.
- APK non compilé.


## Groupe 1.25 — inéquations rationnelles et valeurs interdites
- Module : `app/src/main/assets/understanding/rational-inequality-solver-v1.js`.
- Tests ciblés : `tests/rational-inequality-solver-v1.test.js` (61 cas paramétrés et tests directs).
- Représentation des expressions rationnelles sous forme numérateur/dénominateur ; opérations rationnelles +, -, ×, ÷ et puissances entières limitées.
- Recherche des racines du numérateur et du dénominateur ; les zéros du dénominateur sont conservés comme valeurs interdites, même en présence de facteurs communs.
- Étude de signe sur les intervalles critiques, bornes strictes/larges et unions disjointes.
- Intégration dans `representation.rationalInequalitySolver`, `stages.rationalInequalitySolver` et le contexte JSON ; module chargé par l'application.
- Six tests d'intégration pipeline.
- Validation CI réussie : [workflow 46007360331](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46007360331) — 1 617 tests réussis, 0 échec. Tests ciblés : 104 (61 cas paramétrés et 43 tests directs) ; intégration pipeline : 6 tests supplémentaires.
- APK non compilé.


## Groupe 1.26 — inéquations paramétriques et étude par cas
- Module : `app/src/main/assets/understanding/parametric-inequality-solver-v1.js`.
- Tests ciblés : `tests/parametric-inequality-solver-v1.test.js` (64 tests).
- Étude d'inéquations affines en une variable avec coefficients affines en un paramètre.
- Découpage en cas selon les valeurs critiques, notamment coefficient positif, nul ou négatif.
- Bornes symboliques dépendant du paramètre et substitution facultative d'une valeur numérique.
- Intégration dans `representation.parametricInequalitySolver`, `stages.parametricInequalitySolver` et le contexte JSON ; module chargé dans l'application.
- Six tests d'intégration pipeline.
- Validation CI réussie : [workflow 46008384703](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46008384703) — 1 687 tests réussis, 0 échec. Tests ciblés : 64 ; intégration pipeline : 6 tests supplémentaires.
- APK non compilé.


## Groupe 1.27 — résolution des systèmes d'équations avec paramètres
- Module : `app/src/main/assets/understanding/parametric-equation-system-solver-v1.js`.
- Tests ciblés : `tests/parametric-equation-system-solver-v1.test.js` (60 tests).
- Étude des systèmes linéaires 2×2 avec un paramètre et coefficients affines.
- Déterminant polynomial, valeurs critiques, intervalles de solution unique, formules de Cramer.
- Analyse du rang aux valeurs critiques : système incompatible ou infinité de solutions.
- Substitution facultative d'une valeur numérique du paramètre.
- Intégration dans `representation.parametricEquationSystemSolver`, `stages.parametricEquationSystemSolver` et le contexte JSON ; script chargé dans l'application.
- Six tests d'intégration pipeline.
- Validation CI réussie : [workflow 46009375449](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46009375449) — 1 753 tests réussis, 0 échec. Tests ciblés : 60 ; intégration pipeline : 6 tests supplémentaires.
- APK non compilé.


## Groupe 1.28 — résolution contrôlée des systèmes non linéaires
- Module : `app/src/main/assets/understanding/nonlinear-system-solver-v1.js`.
- Tests ciblés : `tests/nonlinear-system-solver-v1.test.js` (60 tests).
- Résolution d'un système 2×2 composé d'une équation linéaire et d'une équation quadratique, par isolation puis substitution.
- Réduction à un polynôme d'une variable, discriminant, racines réelles et reconstruction des deux inconnues.
- Vérification numérique des solutions dans les deux équations sources.
- Détection des solutions uniques, doubles, doubles intersections, absence de racine réelle, incompatibilité et identité donnant une infinité de solutions.
- Intégration dans `representation.nonlinearSystemSolver`, `stages.nonlinearSystemSolver` et le contexte JSON ; module chargé après le moteur numérique.
- Six tests d'intégration pipeline.
- Validation CI réussie : [workflow 46010749455](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46010749455) — 1 819 tests réussis, 0 échec. Tests ciblés : 60 ; intégration pipeline : 6 tests supplémentaires.
- APK non compilé.


## Groupe 1.29 — systèmes de deux équations quadratiques
- Extension du résolveur local : comparaison des parties quadratiques en (x^2), (xy) et (y^2).
- Si les parties quadratiques sont proportionnelles, élimination par combinaison linéaire pour obtenir une contrainte linéaire, puis isolation, substitution, résolution quadratique et vérification dans les deux sources.
- Détection des équations dépendantes et incompatibles ; refus explicite des parties quadratiques non proportionnelles.
- Tests ciblés : 60 dans `tests/nonlinear-quadratic-pair-solver-v1.test.js).
- Tests d'intégration pipeline ajoutés : 6.
- Validation CI réussie : [workflow 46011543849](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46011543849) — 1 885 tests réussis, 0 échec. Tests ciblés : 60 ; tests d'intégration ajoutés : 6.
- APK non compilé.


## Groupe 1.30 — élimination algébrique par résultant de Sylvester
- Nouveau moteur : `app/src/main/assets/understanding/polynomial-resultant-engine-v1.js`.
- Conversion contrôlée de deux équations polynomiales bivariées de degré total maximal deux en coefficients univariés.
- Construction de la matrice de Sylvester et calcul déterministe du déterminant pour produire le polynôme résultant.
- Le module est chargé dans l'application et intégré au pipeline, à `representation.polynomialResultant`, aux étapes et au contexte JSON.
- Tests ciblés ajoutés : 35 ; tests d'intégration pipeline ajoutés : 6.
- Limite explicitement conservée : le résultant est calculé, mais ses racines ne sont pas isolées et les solutions du système ne sont pas encore reconstruites ni vérifiées.
- Validation CI réussie : [workflow 46013399363](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46013399363) — 1 926 tests réussis, 0 échec ; syntaxe JavaScript vérifiée. Aucun APK compilé.


## Groupe 1.31 — résolution par racines du résultant et substitution arrière
- Nouveau module `app/src/main/assets/understanding/polynomial-system-solver-v1.js`.
- Isolation numérique des racines réelles du résultant jusqu'au degré quatre, avec bornes de Cauchy, points critiques et dichotomie.
- Substitution arrière dans les deux équations sources, résolution linéaire/quadratique et vérification numérique de chaque couple dans les deux équations.
- Déduplication des couples, détection des systèmes sans racine réelle et signalement des cas dégénérés.
- Tests ciblés ajoutés : 50 ; tests d'intégration pipeline ajoutés : 6.
- Validation CI réussie : [workflow 46459579455](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/46459579455) — 1 982 tests réussis, 0 échec. Aucun APK compilé.


## Groupe 1.32 — certification numérique et contrôle de stabilité des solutions polynomiales
- Renforcement du résolveur : résidu absolu et relatif pour chaque équation source, tolérance relative explicitée et contrôle des valeurs finies.
- Chaque couple vérifié reçoit un certificat numérique avec nombre d'équations validées, qualité (précision haute ou acceptable), résidu maximal et tolérance appliquée.
- Le résultat global expose les solutions certifiées, leur qualité, le résidu relatif maximal et le caractère approché de la validation.
- Les racines isolées du résultant exposent également leur résidu polynomial.
- Le pipeline transmet le statut de certification, le nombre de couples certifiés et le résidu relatif maximal.
- Tests ciblés ajoutés : 20 ; tests d'intégration pipeline ajoutés : 6.
- Limite : une certification numérique avec tolérance ne constitue pas une preuve algébrique exacte ; les résultats restent des approximations réelles.
- Aucun APK compilé.
- Validation CI réussie : [workflow 47157915193](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47157915193) — 2 008 tests réussis, 0 échec.


## Groupe 1.33 — détection des facteurs polynomiaux communs
- Le moteur de résultant détecte les facteurs monomiaux communs aux deux polynômes, notamment x, y et leurs produits/puis­sances.
- Les composantes correspondantes du lieu de solutions sont explicitées, par exemple x=0 pour un facteur x.
- Les équations polynomiales proportionnelles sont reconnues comme dépendantes et leur rapport est exposé ; elles décrivent le même ensemble de zéros.
- Le résolveur transmet ces statuts sans inventer de solutions ponctuelles ni prétendre avoir calculé les intersections isolées éventuelles.
- Le pipeline expose le type de facteur commun et le statut de dimension positive.
- Tests ajoutés : 20 tests moteur de résultant, 10 tests résolveur et 6 tests d'intégration pipeline.
- Limites : cette version ne factorise pas encore tous les facteurs affines non monomiaux ; les intersections isolées supplémentaires à une composante commune restent non calculées.
- Aucun APK compilé.
- Validation CI réussie : [workflow 47159230153](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47159230153) — 2 044 tests réussis, 0 échec.


## Groupe 1.34 — factorisation affine commune
- Détection de facteurs affines non monomiaux partagés par deux polynômes quadratiques bivariés réels.
- Factorisation candidate par calcul du discriminant considéré comme polynôme de la seconde variable ; validation numérique de la forme carré affine.
- Comparaison et normalisation des facteurs linéaires des deux polynômes.
- Restitution de l'équation du facteur commun, de ses coefficients et de la composante de solutions correspondante.
- Transmission au résolveur et au pipeline ; aucune solution ponctuelle inventée.
- Tests ajoutés : 15 tests moteur, 10 tests résolveur et 6 tests d'intégration.
- Limites : degrés totaux au plus deux ; facteurs affines réels seulement lorsque le discriminant est un carré affine à la tolérance déclarée ; intersections isolées supplémentaires non calculées.
- Aucun APK compilé.
- Validation CI réussie : [workflow 47160208524](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47160208524) — 2 075 tests réussis, 0 échec.


## Groupe 1.35 — décomposition des polynômes quadratiques
- Chaque équation quadratique bivariée est factorisée indépendamment lorsque deux facteurs affines réels sont candidats.
- Le cofacteur est reconstruit à partir des coefficients du polynôme.
- Les six coefficients sont comparés avant d'accepter la factorisation.
- Les facteurs sont restitués avec coefficients et expressions lisibles.
- Les cas sans facteur affine réel vérifié restent explicitement non factorisés, sans prétendre prouver l'irréductibilité.
- Les factorisations sont transmises au résolveur et au pipeline.
- Tests ajoutés : 20 tests moteur, 8 tests résolveur et 8 tests pipeline.
- Limites : polynômes bivariés de degré total deux ; deux facteurs affines réels uniquement ; vérification numérique tolérancée.
- Aucun APK compilé.
- Validation CI réussie : [workflow 47161297751](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47161297751) — 2 112 tests réussis, 0 échec.

\n## Groupe 1.36 — factorisation univariée de degré supérieur
- Création d'un moteur autonome de factorisation polynomiale univariée réelle, de degré maximal huit.
- Lecture des équations à une inconnue et conversion de l'AST en coefficients ordonnés.
- Recherche bornée de racines rationnelles (numérateur et dénominateur ≤ 100).
- Division synthétique répétée et conservation des multiplicités.
- Factorisation du reste quadratique réel par discriminant.
- Vérification numérique de la reconstruction par multiplication des facteurs et du reste.
- Statuts distincts pour factorisation complète, partielle, absence de facteur trouvé et entrée hors périmètre.
- Intégration au pipeline, au contexte JSON et au chargement de l'application.
- Tests ajoutés : 25 tests moteur et 6 tests pipeline.
- Limites : une variable, degré ≤ 8, recherche rationnelle bornée, pas de facteurs complexes ni de facteurs irrationnels de degré supérieur à deux.
- Aucun APK compilé.
- Validation CI réussie : [workflow 47163012803](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47163012803) — 2 143 tests réussis, 0 échec.


## Groupe 1.37 — factorisation polynomiale multivariée
- Ajout d’un moteur autonome pour les équations polynomiales à exactement deux variables.
- Conversion déterministe de l’AST en polynôme bivarié creux (coefficients numériques réels).
- Degré total maximal six, avec refus explicite au-delà de cette borne.
- Extraction du facteur monomial commun à partir des exposants minimaux.
- Génération bornée de candidats de facteurs affines à coefficients entiers normalisés de valeur absolue au plus quatre.
- Division polynomiale bivariée par un facteur affine, en choisissant l’axe de pivot approprié.
- Extraction répétée des facteurs affines et conservation du quotient résiduel.
- Vérification de reconstruction par multiplication de tous les facteurs et du reste.
- Intégration au pipeline, au contexte JSON et au chargement HTML ; correction du doublon de chargement du moteur univarié.
- Tests ajoutés : 60 tests moteur et 8 tests pipeline.
- Limites : deux variables, degré total six, facteurs affines bornés ; les facteurs non affines, irrationnels hors recherche et complexes ne sont pas couverts. L’absence de facteur trouvé ne prouve pas l’irréductibilité.
- Aucun APK compilé.
- Validation CI réussie : [workflow 47180219887](https://github.com/bassoudahaidara-a11y/IdeeVision-Final/actions/runs/47180219887) — 2 211 tests réussis, 0 échec.
