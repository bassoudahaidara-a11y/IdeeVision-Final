"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const R=require("../app/src/main/assets/understanding/polynomial-resultant-engine-v1.js");
const S=require("../app/src/main/assets/understanding/polynomial-system-solver-v1.js");
const M=require("../app/src/main/assets/understanding/math-expression-model-v1.js");
const N=require("../app/src/main/assets/understanding/numeric-math-engine-v1.js");
const solve=s=>S.solve(s,R,M,N),near=(a,b,t=1e-6)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
test("01 racine linéaire réelle",()=>assert.ok(near(S.realRoots([-6,2]).roots[0],3)));
test("02 deux racines quadratiques",()=>{const a=S.realRoots([6,-5,1]).roots;assert.equal(a.length,2);assert.ok(near(a[0],2)&&near(a[1],3));});
test("03 racine quadratique double",()=>assert.ok(near(S.realRoots([1,-2,1]).roots[0],1)));
test("04 trois racines cubiques",()=>{const a=S.realRoots([-6,11,-6,1]).roots;assert.equal(a.length,3);assert.ok(a.every((v,i)=>near(v,i+1)));});
test("05 quatre racines quartiques",()=>{const a=S.realRoots([24,-50,35,-10,1]).roots;assert.equal(a.length,4);assert.ok(a.every((v,i)=>near(v,i+1,1e-5)));});
test("06 quartique sans racine réelle",()=>assert.equal(S.realRoots([1,0,2,0,1]).roots.length,0));
test("07 polynôme constant non nul",()=>assert.equal(S.realRoots([5]).roots.length,0));
test("08 polynôme nul détecté",()=>assert.equal(S.realRoots([0]).identicallyZero,true));
test("09 degré supérieur à quatre refusé",()=>assert.equal(S.realRoots([1,0,0,0,0,1]).unsupported,true));
test("10 racines ordonnées",()=>{const a=S.realRoots([4,0,-5,0,1]).roots;assert.equal(a.length,4);assert.ok(a.every((v,i)=>near(v,[-2,-1,1,2][i],1e-5)));});
test("11 valeurs proches dédoublonnées",()=>assert.equal(S.realRoots([0,0,1]).roots.length,1));
test("12 borne d'isolation calculée",()=>assert.ok(S.realRoots([-6,11,-6,1]).intervalBound>=4));
test("13 système circulaire résolu",()=>{const r=solve("x^2+y^2=25\nx^2-y^2=9");assert.equal(r.status,"solved");assert.equal(r.solutions.length,4);});
test("14 système à parties quadratiques non proportionnelles",()=>{const r=solve("x^2+y^2=25\nx^2+x*y=10");assert.equal(r.status,"solved");assert.equal(r.solutions.length,4);});
test("15 système général produit un résultant quartique",()=>assert.equal(solve("x^2+y^2=25\nx^2+x*y=10").resultant.degree,4));
test("16 système sans solution réelle",()=>assert.equal(solve("x^2+y^2=25\nx^2+x*y+y^2=10").status,"no_real_solution"));
test("17 système réduit à une solution",()=>{const r=solve("x^2+y^2=0\nx^2+x*y=0");assert.equal(r.status,"solved");assert.equal(r.solutions.length,1);});
test("18 système à racine double",()=>{const r=solve("x^2+y^2=0\nx^2-y^2=0");assert.equal(r.status,"solved");assert.ok(r.solutions.length>=1);});
test("19 les solutions sont vérifiées dans les deux sources",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.verification.length===2&&s.verification.every(v=>v.verified))));
test("20 les résidus sont faibles",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.verification.every(v=>v.residual<1e-6))));
test("21 les deux inconnues sont restituées",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>"x" in s.values&&"y" in s.values)));
test("22 racines négatives conservées",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.some(s=>s.values.x<0)));
test("23 solutions distinctes",()=>{const r=solve("x^2+y^2=25\nx^2-y^2=9");const keys=r.solutions.map(s=>s.values.x.toFixed(5)+","+s.values.y.toFixed(5));assert.equal(new Set(keys).size,keys.length);});
test("24 fractions numériques résolues",()=>assert.equal(solve("x^2/2+y^2=5\nx^2-y^2/2=3").status,"solved"));
test("25 décimaux résolus",()=>assert.equal(solve("0.5*x^2+y^2=4\nx^2-y^2=2").status,"solved"));
test("26 parenthèses prises en charge",()=>assert.equal(solve("(x^2)+(y^2)=25\n(x^2)-(y^2)=9").status,"solved"));
test("27 produits mixtes pris en charge",()=>assert.equal(solve("x^2+2*x*y+y^2=9\nx^2-x*y+y^2=4").status,"solved"));
test("28 le résultat garde le polynôme résultant",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").resultant.coefficientsAscending.length>1));
test("29 statut de résolution explicite",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").status,"solved"));
test("30 provenance de la source préservée",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").source,"x^2+y^2=25\nx^2-y^2=9"));
test("31 système à une seule équation refusé",()=>assert.equal(solve("x^2+y^2=25").status,"two_equations_required"));
test("32 trois équations refusées",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9\nx+y=1").status,"two_equations_required"));
test("33 trois variables refusées",()=>assert.equal(solve("x^2+y^2+z^2=25\nx^2-y^2=9").status,"two_variables_required"));
test("34 fonctions trigonométriques refusées",()=>assert.equal(solve("sin(x)+y^2=5\nx^2-y^2=9").status,"unsupported_expression"));
test("35 puissances cubiques refusées",()=>assert.equal(solve("x^3+y^2=5\nx^2-y^2=9").status,"unsupported_expression"));
test("36 dénominateurs variables refusés",()=>assert.equal(solve("x^2/y+y^2=5\nx^2-y^2=9").status,"unsupported_expression"));
test("37 symboles ambigus refusés",()=>assert.equal(solve("m*x^2+y^2=5\nx^2-y^2=9").status,"ambiguous_symbol"));
test("38 système linéaire non pris en charge par ce moteur",()=>assert.equal(solve("x+y=3\nx-y=1").status,"resultant_degenerate_or_constant"));
test("39 résultat sans IA externe",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").policy.externalAIUsed,false));
test("40 aucun eval",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").policy.evalUsed,false));
test("41 sortie JSON sérialisable",()=>assert.doesNotThrow(()=>JSON.stringify(solve("x^2+y^2=25\nx^2-y^2=9"))));
test("42 diagnostic hors ligne",()=>assert.equal(S.diagnostics().offline,true));
test("43 diagnostic racines réelles",()=>assert.ok(S.diagnostics().capabilities.some(x=>x.includes("racines réelles"))));
test("44 diagnostic substitution arrière",()=>assert.ok(S.diagnostics().capabilities.some(x=>x.includes("substitution arrière"))));
test("45 diagnostic vérification des sources",()=>assert.ok(S.diagnostics().capabilities.some(x=>x.includes("vérification numérique"))));
test("46 limites quartiques explicites",()=>assert.ok(S.diagnostics().limitations.some(x=>x.includes("quatre"))));
test("47 politique indique vérification des équations",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").policy.sourceEquationsVerified,true));
test("48 racines du résultant documentées",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").rootAnalysis.realRoots.length>0));
test("49 solution numérique finie",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>Object.values(s.values).every(Number.isFinite))));
test("50 cas dégénéré ne devient pas une fausse solution",()=>assert.notEqual(solve("x+y=3\nx-y=1").status,"solved"));


// Groupe 1.32 — certification numérique des solutions
test("51 certificat numérique pour chaque solution",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.certificate.status==="verified")));
test("52 certificat compte les équations sources",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.certificate.verifiedEquationCount===2&&s.certificate.totalEquationCount===2)));
test("53 résidu relatif fini",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>Number.isFinite(s.certificate.maxRelativeResidual))));
test("54 tolérance relative explicitée",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.certificate.acceptedRelativeTolerance===1e-7)));
test("55 précision classée",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>["high_precision","acceptable"].includes(s.certificate.quality))));
test("56 certification globale présente",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").numericalCertification.status,"all_solutions_verified"));
test("57 nombre de solutions certifiées cohérent",()=>{const r=solve("x^2+y^2=25\nx^2-y^2=9");assert.equal(r.numericalCertification.verifiedSolutionCount,r.solutions.length);});
test("58 toutes les valeurs certifiées sont finies",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").numericalCertification.finiteSolutions,true));
test("59 résidu relatif global sous la tolérance",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").numericalCertification.maxRelativeResidual<=1e-7));
test("60 catégories de précision cohérentes",()=>{const r=solve("x^2+y^2=25\nx^2-y^2=9");assert.equal(r.numericalCertification.highPrecisionCount+r.numericalCertification.acceptableCount,r.solutions.length);});
test("61 résidu du résultant fourni pour chaque racine",()=>{const r=solve("x^2+y^2=25\nx^2-y^2=9");assert.equal(r.rootAnalysis.polynomialResiduals.length,r.rootAnalysis.realRoots.length);});
test("62 résidus du résultant non négatifs",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").rootAnalysis.polynomialResiduals.every(x=>x.absoluteResidual>=0)));
test("63 résidu absolu du couple exposé",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.certificate.maxAbsoluteResidual>=0)));
test("64 résidu relatif par équation conservé",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.verification.every(v=>Number.isFinite(v.relativeResidual)))));
test("65 chaque vérification déclare sa tolérance",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.verification.every(v=>v.tolerance===1e-7))));
test("66 chaque vérification déclare sa qualité",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.verification.every(v=>["high_precision","acceptable"].includes(v.quality)))));
test("67 certification explicitement approchée",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").numericalCertification.approximate,true));
test("68 diagnostics mentionnent le certificat numérique",()=>assert.ok(S.diagnostics().capabilities.some(x=>x.includes("certificat numérique"))));
test("69 limites excluent la preuve exacte",()=>assert.ok(S.diagnostics().limitations.some(x=>x.includes("preuves exactes"))));
test("70 solutions certifiées ont toutes des valeurs finies",()=>assert.ok(solve("x^2+y^2=25\nx^2-y^2=9").solutions.every(s=>s.certificate.allValuesFinite)));


// Groupe 1.33 — propagation prudente des facteurs communs
test("71 résolveur signale un facteur commun",()=>assert.equal(solve("x^2+x*y=0\nx*y+x=0").status,"common_factor_detected"));
test("72 résolveur transmet le facteur commun",()=>assert.equal(solve("x^2+x*y=0\nx*y+x=0").commonFactor.expression,"x"));
test("73 résolveur ne fabrique pas de solutions ponctuelles",()=>assert.equal(solve("x^2+x*y=0\nx*y+x=0").solutions.length,0));
test("74 résolveur conserve le statut de dimension positive",()=>assert.equal(solve("x^2+x*y=0\nx*y+x=0").policy.positiveDimensionalSetDetected,true));
test("75 équations proportionnelles signalées comme dépendantes",()=>assert.equal(solve("x^2+y^2=9\n2*x^2+2*y^2=18").status,"dependent_polynomial_equations"));
test("76 rapport entre équations transmis",()=>assert.equal(solve("x^2+y^2=9\n2*x^2+2*y^2=18").commonFactor.ratio,2));
test("77 politique de calcul reste non résolue",()=>assert.equal(solve("x^2+y^2=9\n2*x^2+2*y^2=18").policy.solutionsComputed,false));
test("78 diagnostic limite les facteurs communs",()=>assert.ok(S.diagnostics().limitations.some(x=>x.includes("composantes communes"))));
test("79 système sans facteur conserve son statut résolu",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").status,"solved"));
test("80 résultat commun sérialisable",()=>assert.doesNotThrow(()=>JSON.stringify(solve("x^2+x*y=0\nx*y+x=0"))));


// Groupe 1.34 — transmission des facteurs affines
test("81 résolveur détecte un facteur affine commun",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").status,"common_factor_detected"));
test("82 résolveur transmet le type de facteur affine",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").commonFactor.kind,"common_affine_linear"));
test("83 résolveur transmet l'équation de la droite",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").commonFactor.equation,"x+y+1=0"));
test("84 résolveur n'invente pas de points isolés",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").solutions.length,0));
test("85 résolveur signale la dimension positive",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").policy.positiveDimensionalSetDetected,true));
test("86 résultat affine sérialisable",()=>assert.doesNotThrow(()=>JSON.stringify(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0"))));
test("87 système standard conserve ses quatre solutions",()=>assert.equal(solve("x^2+y^2=25\nx^2-y^2=9").solutions.length,4));
test("88 facteur monomial reste reconnu",()=>assert.equal(solve("x^2+x*y=0\nx*y+x=0").commonFactor.kind,"common_monomial"));
test("89 diagnostic affine ajouté",()=>assert.ok(S.diagnostics().limitations.some(x=>x.includes("composantes communes"))));
test("90 politique sans solutions calculées",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").policy.solutionsComputed,false));


// Groupe 1.35 — propagation des factorisations quadratiques
test("91 résolveur transmet les factorisations du système à facteur commun",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").factorizations.length,2));
test("92 résolveur conserve la reconstruction du premier polynôme",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").factorizations[0].reconstructionVerified,true));
test("93 résolveur transmet les facteurs du premier polynôme",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").factorizations[0].factors.length,2));
test("94 résolveur garde le statut des quadratiques sans facteur réel",()=>assert.equal(solve("x^2+y^2=1;x^2-y^2=2").factorizations[0].status,"no_real_affine_factor_verified"));
test("95 résolveur ne change pas le statut du facteur commun",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").status,"common_factor_detected"));
test("96 résolveur ne prétend pas calculer les solutions ponctuelles",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").policy.solutionsComputed,false));
test("97 factorisations du résolveur sérialisables",()=>assert.doesNotThrow(()=>JSON.stringify(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").factorizations)));
test("98 résolveur conserve les sources des deux polynômes",()=>assert.equal(solve("x^2+3*x*y+2*y^2+4*x+5*y+3=0;2*x^2+x*y-y^2+6*x+3*y+4=0").factorizations.length,2));

test("99 résolveur transmet aussi les facteurs d'un système sans facteur commun",()=>assert.equal(solve("x^2+y^2=1;x^2-y^2=2").factorizations.length,2));
