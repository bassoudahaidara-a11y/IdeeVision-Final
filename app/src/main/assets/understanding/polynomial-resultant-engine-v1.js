/* Idée Vision — Élimination polynomiale par résultant de Sylvester v1 */
(function(root){"use strict";
const VERSION="1.0.0",EPS=1e-9,clean=n=>Math.abs(n)<EPS?0:Number(n.toPrecision(12));
function un(n){while(n&&n.type==="group")n=n.expression;return n;}
function add(a,b,s=1){const o=new Map(a);for(const [k,v] of b)o.set(k,clean((o.get(k)||0)+s*v));for(const [k,v] of o)if(Math.abs(v)<EPS)o.delete(k);return o;}
function mul(a,b){const o=new Map();for(const [ka,va] of a)for(const [kb,vb] of b){const [x,y]=ka.split(",").map(Number),[u,v]=kb.split(",").map(Number),k=(x+u)+","+(y+v);if(x+u+y+v>2)return {error:"total_degree_above_two"};o.set(k,clean((o.get(k)||0)+va*vb));}for(const [k,v] of o)if(Math.abs(v)<EPS)o.delete(k);return o;}
function scale(a,k){return new Map([...a].map(([x,v])=>[x,clean(v*k)]).filter(([,v])=>Math.abs(v)>EPS));}
function toPoly(n,vars){n=un(n);if(!n)return {error:"missing_ast"};if(n.type==="number")return new Map([["0,0",n.value]]);if(n.type==="variable"){const i=vars.indexOf(n.name);if(i<0)return {error:"unknown_variable"};const e=[0,0];e[i]=1;return new Map([[e.join(","),1]]);}if(n.type==="unit_or_variable")return {error:"ambiguous_unit_symbol"};if(n.type==="unary"){const a=toPoly(n.argument,vars);return a.error?a:n.operator==="-"?scale(a,-1):a;}if(n.type!=="binary")return {error:"unsupported_ast_node"};const a=toPoly(n.left,vars),b=toPoly(n.right,vars);if(a.error)return a;if(b.error)return b;if(n.operator==="+")return add(a,b);if(n.operator==="-")return add(a,b,-1);if(["*","×","·"].includes(n.operator))return mul(a,b);if(["/","÷"].includes(n.operator)){if(b.size!==1||!b.has("0,0")||Math.abs(b.get("0,0"))<EPS)return {error:"numeric_denominator_required"};return scale(a,1/b.get("0,0"));}if(n.operator==="^"){if(b.size!==1||!b.has("0,0")||![0,1,2].includes(b.get("0,0")))return {error:"power_zero_to_two_required"};let r=new Map([["0,0",1]]);for(let i=0;i<b.get("0,0");i++){r=mul(r,a);if(r.error)return r;}return r;}return {error:"unsupported_operator"};}
function equation(source,M,vars){const p=M.parse(source),a=un(p.ast);if(p.kind!=="equation"||p.issues.length||!a||a.type!=="binary"||!["=","=="].includes(a.operator))return {error:"invalid_equation"};const l=toPoly(a.left,vars),r=toPoly(a.right,vars);if(l.error||r.error)return {error:l.error||r.error};return {source,ast:a,terms:add(l,r,-1)};}
function trim(a){const o=a.slice();while(o.length>1&&Math.abs(o[o.length-1])<EPS)o.pop();return o.map(clean);}
function pAdd(a,b,s=1){const o=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<o.length;i++)o[i]=clean((a[i]||0)+s*(b[i]||0));return trim(o);}
function pMul(a,b){const o=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)o[i+j]+=a[i]*b[j];return trim(o);}
function pScale(a,k){return trim(a.map(x=>clean(x*k)));}
function coefficients(terms,xIndex){const out=[[],[],[]];for(const [key,value] of terms){const e=key.split(",").map(Number),xp=e[xIndex],yp=e[1-xIndex];out[xp][yp]=clean((out[xp][yp]||0)+value);}return out.map(a=>trim(Array.from({length:Math.max(1,a.length)},(_,i)=>a[i]||0)));}
function determinant(matrix){const n=matrix.length,used=Array(n).fill(false);let total=[0];function walk(row,prod,sign){if(row===n){total=pAdd(total,pScale(prod,sign));return;}for(let col=0;col<n;col++){if(used[col])continue;let inversions=0;for(let j=col+1;j<n;j++)if(used[j])inversions++;used[col]=true;walk(row+1,pMul(prod,matrix[row][col]),inversions%2?-sign:sign);used[col]=false;}}walk(0,[1],1);return trim(total);}
function resultant(a,b){const da=a.length-1,db=b.length-1;if(da<1||db<1)return {error:"each_equation_must_depend_on_eliminated_variable"};const z=[0],m=[];for(let i=0;i<db;i++)m.push([...Array(i).fill(z),...a.slice().reverse(),...Array(db-1-i).fill(z)]);for(let i=0;i<da;i++)m.push([...Array(i).fill(z),...b.slice().reverse(),...Array(da-1-i).fill(z)]);return determinant(m);}

function linearFactors(terms,vars,xi){
 const yi=1-xi,at=(x,y)=>terms.get((xi===0?x+","+y:y+","+x))||0;
 const A=at(2,0),B=at(1,1),C=at(0,2),D=at(1,0),E=at(0,1),F=at(0,0);
 if(Math.abs(A)<EPS)return [];
 const d2=B*B-4*A*C,d1=2*B*D-4*A*E,d0=D*D-4*A*F;
 if(d2< -EPS||d0< -EPS)return [];
 const u=Math.sqrt(Math.max(0,d2)),v=Math.sqrt(Math.max(0,d0)),out=[];
 for(const sign of [1,-1]){
  const vv=sign*v;if(Math.abs(2*u*vv-d1)>1e-7*Math.max(1,Math.abs(d1),Math.abs(2*u*vv)))continue;
  for(const s of [1,-1]){
   const line=xi===0?[2*A,B+s*u,D+s*vv]:[B+s*u,2*A,D+s*vv];
   const first=line.find(x=>Math.abs(x)>EPS);if(!first)continue;
   const normalized=line.map(x=>clean(x/first));
   if(!out.some(q=>q.every((x,i)=>Math.abs(x-normalized[i])<1e-7)))out.push(normalized);
  }
 }
 return out;
}
function commonAffineFactor(a,b,vars){
 for(const xi of [0,1]){
  const left=linearFactors(a,vars,xi),right=linearFactors(b,vars,xi);
  for(const l of left)for(const r of right)if(l.every((x,i)=>Math.abs(x-r[i])<=1e-7*Math.max(1,Math.abs(x),Math.abs(r[i])))){
   const [ax,by,c]=l,parts=[];
   if(Math.abs(ax)>EPS)parts.push((ax===1?"":ax===-1?"-":ax)+"*"+vars[0]);
   if(Math.abs(by)>EPS)parts.push((by>0&&parts.length?"+":"")+(by===1?"":by===-1?"-":by)+"*"+vars[1]);
   if(Math.abs(c)>EPS)parts.push((c>0&&parts.length?"+":"")+String(c));
   const expression=parts.join("").replaceAll("*","");
   return {kind:"common_affine_linear",coefficients:{[vars[0]]:ax,[vars[1]]:by,constant:c},expression,equation:expression+"=0",components:[{equation:expression+"=0",reason:"facteur affine commun"}],positiveDimensional:true,additionalIntersections:"not_analyzed",factorizationMethod:"quadratic_discriminant_square"};
  }
 }
 return null;
}

function close(a,b){return Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b));}
function affineExpression(line,vars){
 const [a,b,c]=line,parts=[];
 function term(v,name){if(Math.abs(v)<EPS)return "";const magnitude=Math.abs(v)===1?"":String(clean(Math.abs(v)));return (v<0?"-":"+")+magnitude+name;}
 if(Math.abs(a)>EPS)parts.push((a<0?"-":"")+(Math.abs(a)===1?"":String(clean(Math.abs(a))))+vars[0]);
 if(Math.abs(b)>EPS)parts.push(term(b,vars[1]));
 if(Math.abs(c)>EPS)parts.push((c<0?"-":"+")+String(clean(Math.abs(c))));
 let out=parts.join("");if(out.startsWith("+"))out=out.slice(1);return out||"0";
}
function cofactorFor(terms,line,vars){
 const get=(x,y)=>terms.get(x+","+y)||0,A=get(2,0),B=get(1,1),C=get(0,2),D=get(1,0),E=get(0,1),F=get(0,0);
 const [a,b,c]=line;let d,e,f;
 if(Math.abs(a)>EPS){d=A/a;e=(B-b*d)/a;f=(D-c*d)/a;}
 else if(Math.abs(b)>EPS){d=B/b;e=C/b;f=(E-c*e)/b;}
 else return null;
 const predicted=[a*d,a*e+b*d,b*e,a*f+c*d,b*f+c*e,c*f],actual=[A,B,C,D,E,F];
 if(!predicted.every((v,i)=>close(v,actual[i])))return null;
 const q=[d,e,f],first=q.find(v=>Math.abs(v)>EPS);if(!first)return null;
 return q.map(v=>clean(v/first));
}
function factorizeQuadratic(terms,vars){
 const degree=Math.max(0,...[...terms.keys()].map(k=>k.split(",").map(Number).reduce((a,b)=>a+b,0)));
 const base={sourceDegree:degree,method:"real_affine_factor_candidate_with_coefficient_reconstruction"};
 if(degree!==2)return {...base,status:"not_quadratic",factors:[]};
 const candidates=[];for(const xi of [0,1])for(const line of linearFactors(terms,vars,xi))if(!candidates.some(q=>q.every((v,i)=>close(v,line[i]))))candidates.push(line);
 for(const line of candidates){
  const cofactor=cofactorFor(terms,line,vars);if(!cofactor)continue;
  const factors=[line,cofactor].map(coefficients=>({coefficients:{[vars[0]]:clean(coefficients[0]),[vars[1]]:clean(coefficients[1]),constant:clean(coefficients[2])},expression:affineExpression(coefficients,vars)}));
  const signature=factors.map(x=>x.expression).sort().join("|");
  return {...base,status:"factored_over_reals",factorCount:2,factors,reconstructionVerified:true,unorderedSignature:signature};
 }
 return {...base,status:"no_real_affine_factor_verified",factors:[],reconstructionVerified:false};
}
function factorizeRows(rows,vars){return rows.map((row,index)=>({equationIndex:index,source:row.source,...factorizeQuadratic(row.terms,vars)}));}
function commonFactor(a,b,vars){
 const minP=terms=>{const out=[Infinity,Infinity];for(const key of terms.keys()){const e=key.split(",").map(Number);out[0]=Math.min(out[0],e[0]);out[1]=Math.min(out[1],e[1]);}return out.map(x=>Number.isFinite(x)?x:0);};
 const pa=minP(a),pb=minP(b),powers=pa.map((x,i)=>Math.min(x,pb[i]));
 if(powers.some(x=>x>0)){
  const factors=powers.map((power,i)=>power?{variable:vars[i],power,equation:vars[i]+"=0"}:null).filter(Boolean);
  return {kind:"common_monomial",expression:factors.map(x=>x.variable+(x.power>1?"^"+x.power:"")).join("*"),powers:Object.fromEntries(vars.map((v,i)=>[v,powers[i]])),components:factors.map(x=>({equation:x.equation,variable:x.variable,reason:"le facteur commun s'annule"})),positiveDimensional:true,additionalIntersections:"not_analyzed"};
 }
 const affine=commonAffineFactor(a,b,vars);if(affine)return affine;
 const keys=[...new Set([...a.keys(),...b.keys()])],first=keys.find(k=>Math.abs(a.get(k)||0)>EPS);
 if(first){
  const ratio=(b.get(first)||0)/(a.get(first)||1),proportional=keys.every(k=>Math.abs((b.get(k)||0)-ratio*(a.get(k)||0))<=EPS*Math.max(1,Math.abs(b.get(k)||0),Math.abs(ratio*(a.get(k)||0))));
  const degree=Math.max(...keys.map(k=>k.split(",").map(Number).reduce((x,y)=>x+y,0)));
  if(proportional&&degree>0)return {kind:"proportional_polynomials",ratio,polynomialTerms:[...a].map(([powers,coefficient])=>({powers:powers.split(",").map(Number),coefficient})),equationsDefineSameZeroSet:true,positiveDimensional:true,additionalIntersections:"none_distinct_from_common_curve"};
 }
 return null;
}
function analyze(input,M){const source=String(input==null?"":input),lines=source.split(/\n|;/).map(s=>s.trim()).filter(s=>/[=＝]/.test(s)),base={engine:"IdeeVisionPolynomialResultant",version:VERSION,offline:true,source,ready:true,equations:[],variables:[],eliminationVariable:null,resultant:null,issues:[],policy:{externalAIUsed:false,evalUsed:false,sourcePreserved:true,solutionsComputed:false}};if(!M)return {...base,ready:false,status:"dependency_missing",issues:[{code:"math_expression_model_missing"}]};if(lines.length!==2)return {...base,status:"two_equations_required",issues:[{code:"exactly_two_equations_required"}]};const parsed=lines.map(s=>M.parse(s)),vars=[...new Set(parsed.flatMap(p=>p.variables.map(v=>v.name)))].sort();if(parsed.some(p=>p.unitCandidates.length))return {...base,status:"ambiguous_symbol",variables:vars,issues:[{code:"ambiguous_unit_symbol"}]};if(vars.length!==2)return {...base,status:"two_variables_required",variables:vars,issues:[{code:"exactly_two_variables_required"}]};const rows=lines.map(s=>equation(s,M,vars));if(rows.some(r=>r.error))return {...base,status:"unsupported_expression",variables:vars,equations:rows.map((r,i)=>({source:lines[i],error:r.error||null})),issues:rows.filter(r=>r.error).map(r=>({code:r.error}))};const degree=Math.max(...rows.flatMap(r=>[...r.terms.keys()].map(k=>k.split(",").map(Number).reduce((a,b)=>a+b,0))));if(degree>2)return {...base,status:"degree_limit_exceeded",variables:vars,issues:[{code:"total_degree_two_maximum"}]};const factorizations=factorizeRows(rows,vars);const shared=commonFactor(rows[0].terms,rows[1].terms,vars);if(shared)return {...base,status:shared.kind==="proportional_polynomials"?"dependent_polynomial_equations":"common_factor_detected",variables:vars,equations:rows.map(r=>({source:r.source})),factorizations,commonFactor:shared,policy:{...base.policy,positiveDimensionalSetDetected:true,solutionsComputed:false},issues:[{code:"common_polynomial_factor_creates_positive_dimensional_solution_set"}]};const attempts=[0,1].map(ix=>({index:ix,coeffs:rows.map(r=>coefficients(r.terms,ix))}));let selected=null;for(const a of attempts){if(a.coeffs.every(c=>c.length<=3)&&a.coeffs.every(c=>c.length>1)){const r=resultant(a.coeffs[0],a.coeffs[1]);if(!r.error&&r.some((v,i)=>i>0&&Math.abs(v)>EPS)){selected={...a,resultant:r};break;}}}if(!selected)return {...base,status:"resultant_degenerate_or_constant",variables:vars,equations:rows.map(r=>({source:r.source})),issues:[{code:"no_nonconstant_resultant_for_supported_elimination"}]};return {...base,status:"resultant_computed_not_solved",variables:vars,factorizations,equations:rows.map(r=>({source:r.source,degree:Math.max(...[...r.terms.keys()].map(k=>k.split(",").map(Number).reduce((a,b)=>a+b,0)))})),eliminationVariable:vars[selected.index],remainingVariable:vars[1-selected.index],resultant:{variable:vars[1-selected.index],coefficientsAscending:selected.resultant,degree:selected.resultant.length-1,notation:selected.resultant.map((c,i)=>c?String(c)+(i?"*"+vars[1-selected.index]+"^"+i:""):"").filter(Boolean).join(" + ")},equationTerms:rows.map(r=>[...r.terms].map(([key,coefficient])=>{const e=key.split(",").map(Number);return {powers:e,coefficient};})),policy:{...base.policy,solutionsComputed:false},issues:[{code:"real_root_isolation_and_back_substitution_are_next_steps"}]};}
function diagnostics(){return {name:"Élimination algébrique par résultant",version:VERSION,offline:true,capabilities:["lecture de deux équations polynomiales","deux variables exactement","degré total maximal deux","coefficients numériques réels","parenthèses et priorités héritées du parseur","addition et soustraction polynomiales","multiplication polynomiale contrôlée","puissances entières zéro à deux","fractions à dénominateur numérique non nul","détection des symboles d'unités ambigus","décomposition en coefficients selon une variable","construction de la matrice de Sylvester","calcul déterministe du déterminant par permutations","calcul du résultant polynomial","comparaison des deux axes d'élimination","détection des facteurs monomiaux communs","détection des polynômes proportionnels","factorisation réelle de quadratiques en deux facteurs affines","vérification de reconstruction par coefficients","décomposition indépendante de chaque équation","signalement conservateur des quadratiques sans facteur affine réel vérifié","détection de facteurs affines communs non monomiaux par discriminant carré","identification des composantes de dimension positive","conservation des équations sources","sortie de coefficients ordonnés","aucune IA externe","aucun eval"],limitations:["le résultant est calculé mais ses racines ne sont pas encore isolées","aucune reconstruction ni vérification de solutions à ce stade","deux équations, deux variables","degré total maximal deux","coefficients numériques seulement","cas dégénérés ou résultant constant signalés","la factorisation affine est limitée aux polynômes quadratiques réels dont le discriminant est un carré affine exact à tolérance numérique","les intersections isolées en plus d’une composante commune ne sont pas calculées","la factorisation ne certifie que les produits de deux facteurs affines réels vérifiés par reconstruction ; les formes irréductibles générales et les facteurs non affines ne sont pas décomposés"]};}
const api=Object.freeze({version:VERSION,analyze,diagnostics});root.IdeeVisionPolynomialResultant=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
