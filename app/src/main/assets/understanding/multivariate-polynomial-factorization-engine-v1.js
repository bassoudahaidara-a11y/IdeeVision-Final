/* Idée Vision — Factorisation multivariée réelle, bornée et vérifiée v1 */
(function(root){"use strict";
const VERSION="1.0.0",EPS=1e-9,MAX_TOTAL_DEGREE=6,MAX_FACTOR_COEFFICIENT=4,MAX_FACTORS=6;
const clean=n=>Math.abs(n)<EPS?0:Number(n.toPrecision(12));
function un(n){while(n&&n.type==="group")n=n.expression;return n;}
function key(i,j){return i+","+j;}
function exponents(k){return k.split(",").map(Number);}
function trim1(a){const r=a.slice();while(r.length>1&&Math.abs(r[r.length-1])<EPS)r.pop();return r.map(clean);}
function add1(a,b,s=1){const r=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<r.length;i++)r[i]=clean((a[i]||0)+s*(b[i]||0));return trim1(r);}
function mul1(a,b){const r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return trim1(r);}
function scale1(a,k){return trim1(a.map(v=>clean(v*k)));}
function addPoly(a,b,s=1){const r=new Map(a);for(const [k,v] of b)r.set(k,clean((r.get(k)||0)+s*v));for(const [k,v] of r)if(Math.abs(v)<EPS)r.delete(k);return r;}
function mulPoly(a,b){const r=new Map();for(const [ka,va] of a)for(const [kb,vb] of b){const [x,y]=exponents(ka),[u,v]=exponents(kb),i=x+u,j=y+v;if(i+j>MAX_TOTAL_DEGREE)return {error:"total_degree_limit_exceeded"};const k=key(i,j);r.set(k,clean((r.get(k)||0)+va*vb));}for(const [k,v] of r)if(Math.abs(v)<EPS)r.delete(k);return r;}
function scalePoly(a,k){return new Map([...a].map(([m,v])=>[m,clean(v*k)]).filter(([,v])=>Math.abs(v)>EPS));}
function degree(a){let d=-1;for(const [k,v] of a)if(Math.abs(v)>EPS){const e=exponents(k);d=Math.max(d,e[0]+e[1]);}return d;}
function toPoly(n,vars){
 n=un(n);if(!n)return {error:"missing_ast"};
 if(n.type==="number")return new Map([[key(0,0),n.value]]);
 if(n.type==="variable"){const i=vars.indexOf(n.name);if(i<0)return {error:"unknown_variable"};return new Map([[key(i===0?1:0,i===1?1:0),1]]);}
 if(n.type==="unit_or_variable")return {error:"ambiguous_unit_symbol"};
 if(["constant","function","root"].includes(n.type))return {error:"non_polynomial_node"};
 if(n.type==="unary"){const a=toPoly(n.argument,vars);return a.error?a:n.operator==="-"?scalePoly(a,-1):a;}
 if(n.type!=="binary")return {error:"unsupported_ast_node"};
 const a=toPoly(n.left,vars),b=toPoly(n.right,vars);if(a.error)return a;if(b.error)return b;
 if(n.operator==="+")return addPoly(a,b);if(n.operator==="-")return addPoly(a,b,-1);
 if(["*","×","·"].includes(n.operator))return mulPoly(a,b);
 if(["/","÷"].includes(n.operator)){if(b.size!==1||!b.has(key(0,0))||Math.abs(b.get(key(0,0)))<EPS)return {error:"numeric_denominator_required"};return scalePoly(a,1/b.get(key(0,0)));}
 if(n.operator==="^"){if(b.size!==1||!b.has(key(0,0))||!Number.isInteger(b.get(key(0,0)))||b.get(key(0,0))<0)return {error:"nonnegative_integer_power_required"};const power=b.get(key(0,0));if(degree(a)*power>MAX_TOTAL_DEGREE)return {error:"total_degree_limit_exceeded"};let r=new Map([[key(0,0),1]]);for(let i=0;i<power;i++){r=mulPoly(r,a);if(r.error)return r;}return r;}
 return {error:"unsupported_operator"};
}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a||1;}
function candidates(){
 const out=[],seen=new Set();
 for(let a=-MAX_FACTOR_COEFFICIENT;a<=MAX_FACTOR_COEFFICIENT;a++)for(let b=-MAX_FACTOR_COEFFICIENT;b<=MAX_FACTOR_COEFFICIENT;b++)for(let c=-MAX_FACTOR_COEFFICIENT;c<=MAX_FACTOR_COEFFICIENT;c++){
  if(!a&&!b)continue;const first=a||b||c;if(first<0)continue;const g=gcd(gcd(a,b),c),v=[a/g,b/g,c/g],k=v.join(",");
  if(!seen.has(k)){seen.add(k);out.push(v);}
 }
 return out.sort((u,v)=>Math.abs(u[0])+Math.abs(u[1])+Math.abs(u[2])-Math.abs(v[0])-Math.abs(v[1])-Math.abs(v[2])||u.join(",").localeCompare(v.join(",")));
}
const CANDIDATES=candidates();
function divideByLinear(poly,line){
 const [a,b,c]=line,swap=Math.abs(a)<EPS,lead=swap?b:a,other=swap?a:b;
 const coeff=[],max=degree(poly);
 for(let k=0;k<=max;k++)coeff[k]=[0];
 for(const [m,v] of poly){let [x,y]=exponents(m);if(swap)[x,y]=[y,x];coeff[x][y]=clean((coeff[x][y]||0)+v);}
 for(let k=0;k<coeff.length;k++)coeff[k]=trim1(coeff[k]);
 const q=Array(Math.max(1,coeff.length-1)).fill(null).map(()=>[0]),qpoly=[clean(c/lead),clean(other/lead)];
 for(let k=coeff.length-1;k>=1;k--){q[k-1]=scale1(coeff[k],1/lead);coeff[k-1]=add1(coeff[k-1],mul1(qpoly,q[k-1]),-1);}
 const rem=trim1(coeff[0]);if(rem.some(v=>Math.abs(v)>EPS*100))return null;
 const result=new Map();for(let x=0;x<q.length;x++)for(let y=0;y<q[x].length;y++){const v=clean(q[x][y]);if(Math.abs(v)>EPS){result.set(swap?key(y,x):key(x,y),v);}}
 return result;
}
function monomialFactor(poly){
 if(!poly.size)return null;let minX=Infinity,minY=Infinity;for(const k of poly.keys()){const [x,y]=exponents(k);minX=Math.min(minX,x);minY=Math.min(minY,y);}
 if(!minX&&!minY)return null;const out=new Map();for(const [k,v] of poly){const [x,y]=exponents(k);out.set(key(x-minX,y-minY),v);}return {powers:[minX,minY],quotient:out};
}
function termList(poly){return [...poly].sort((a,b)=>{const x=exponents(a[0]),y=exponents(b[0]);return y[0]+y[1]-x[0]-x[1]||y[0]-x[0]||y[1]-x[1];}).map(([k,coefficient])=>({powers:exponents(k),coefficient:clean(coefficient)}));}
function expression(poly,vars){const terms=termList(poly);if(!terms.length)return "0";return terms.map((t,i)=>{const [x,y]=t.powers,co=t.coefficient,abs=Math.abs(co),parts=[];if(x)parts.push(vars[0]+(x>1?"^"+x:""));if(y)parts.push(vars[1]+(y>1?"^"+y:""));const body=parts.join("*"),v=body?(abs===1?body:String(abs)+"*"+body):String(abs);return (i===0?(co<0?"-":""):(co<0?" - ":" + "))+v;}).join("");}
function multiplyFactors(factors,remainder){let out=new Map([[key(0,0),1]]);for(const f of factors){out=mulPoly(out,f.polynomial);if(out.error)return out;}return mulPoly(out,remainder);}
function verify(a,b){if(a.error||a.size!==b.size)return false;for(const [k,v] of a)if(Math.abs(v-(b.get(k)||0))>1e-7*Math.max(1,Math.abs(v),Math.abs(b.get(k)||0)))return false;return true;}
function analyze(source,MathModel){
 const raw=String(source==null?"":source),parsed=MathModel&&MathModel.parse?MathModel.parse(raw):null;
 const base={engine:"IdeeVisionMultivariatePolynomialFactorization",version:VERSION,offline:true,source:raw,ready:!!parsed,variables:[],totalDegree:null,status:"not_analyzed",factors:[],remainder:null,reconstructionVerified:false,policy:{externalAIUsed:false,evalUsed:false,realFactorsOnly:true,solutionSetClaimed:false,exactProof:false}};
 if(!parsed||parsed.issues.length||parsed.kind!=="equation")return {...base,status:"unsupported_input",issues:[{code:"one_valid_polynomial_equation_required"}]};
 const ast=un(parsed.ast);if(!ast||ast.type!=="binary"||!["=","=="].includes(ast.operator))return {...base,status:"unsupported_input",issues:[{code:"equation_required"}]};
 const vars=[...new Set(parsed.variables.map(v=>v.name))];if(vars.length!==2)return {...base,variables:vars,status:"unsupported_input",issues:[{code:vars.length?"exactly_two_variables_required":"two_variables_required"}]};
 const left=toPoly(ast.left,vars),right=toPoly(ast.right,vars);if(left.error||right.error){const code=left.error||right.error;return {...base,variables:vars,status:code==="total_degree_limit_exceeded"?"degree_limit_exceeded":"unsupported_polynomial",issues:[{code}]};}
 const original=addPoly(left,right,-1),totalDegree=degree(original);if(totalDegree<1)return {...base,variables:vars,totalDegree,status:"constant_or_identity_equation",issues:[{code:"non_positive_polynomial_degree"}]};
 if(totalDegree>MAX_TOTAL_DEGREE)return {...base,variables:vars,totalDegree,status:"degree_limit_exceeded",issues:[{code:"maximum_total_degree_six"}]};
 let remainder=new Map(original),factors=[];
 const mono=monomialFactor(remainder);if(mono){const [x,y]=mono.powers;const p=new Map([[key(x,y),1]]);factors.push({kind:"common_monomial",powers:[x,y],polynomial:p,terms:termList(p),expression:expression(p,vars),method:"minimum_exponents"});remainder=mono.quotient;}
 let count=0;
 while(count<MAX_FACTORS&&degree(remainder)>0){
  let found=null;for(const line of CANDIDATES){const q=divideByLinear(remainder,line);if(q&&q.size){found={line,quotient:q};break;}}
  if(!found)break;
  const p=new Map([[key(1,0),found.line[0]],[key(0,1),found.line[1]],[key(0,0),found.line[2]]]);for(const [k,v] of [...p])if(Math.abs(v)<EPS)p.delete(k);
  factors.push({kind:"real_affine",coefficients:found.line.slice(),polynomial:p,terms:termList(p),expression:"("+expression(p,vars)+")",method:"bounded_integer_affine_division"});remainder=found.quotient;count++;
 }
 const rebuilt=multiplyFactors(factors,remainder),verified=verify(rebuilt,original),complete=verified&&degree(remainder)===0&&factors.length>0;
 const status=complete?"fully_factored_over_reals":factors.length?"partially_factored":"no_bounded_affine_factor_found";
 return {...base,ready:true,variables:vars,totalDegree,status,factors:factors.map(f=>({kind:f.kind,powers:f.powers||null,coefficients:f.coefficients||null,terms:f.terms,expression:f.expression,method:f.method})),remainder:{terms:termList(remainder),expression:expression(remainder,vars),totalDegree:degree(remainder)},reconstructionVerified:verified,searchBounds:{integerAffineCoefficients:MAX_FACTOR_COEFFICIENT,maxFactors:MAX_FACTORS,maxTotalDegree:MAX_TOTAL_DEGREE},method:"common_monomial_then_bounded_affine_factor_division",issues:complete?[]:[{code:factors.length?"unfactored_polynomial_remainder":"no_bounded_affine_factor_found"}],policy:{externalAIUsed:false,evalUsed:false,realFactorsOnly:true,solutionSetClaimed:false,exactProof:false}};
}
function diagnostics(){return {name:"Factorisation polynomiale multivariée",version:VERSION,offline:true,capabilities:["équation polynomiale à exactement deux variables","coefficients numériques réels","degré total maximal six","addition, soustraction, multiplication et puissances entières bornées","fractions à dénominateur numérique non nul","extraction du facteur monomial commun par exposants minimaux","génération bornée de facteurs affines entiers normalisés","division polynomiale bivariée par facteur affine","extraction répétée des facteurs affines","prise en charge des facteurs répétés","conservation du quotient non factorisé","vérification de reconstruction par multiplication","ordre déterministe des facteurs","reconnaissance des expressions non polynomiales","signalement des limites et ambiguïtés","aucune IA externe","aucun eval"],limitations:["exactement deux variables","degré total maximal six","coefficients des facteurs affines entiers normalisés de valeur absolue au plus quatre","les facteurs quadratiques ou supérieurs non affines ne sont pas recherchés","les facteurs irrationnels non couverts par la recherche bornée ne sont pas trouvés","les facteurs complexes ne sont pas restitués","l'absence de facteur trouvé ne prouve pas l'irréductibilité","calcul numérique avec tolérance, sans preuve exacte"]};}
const api=Object.freeze({version:VERSION,analyze,diagnostics});root.IdeeVisionMultivariatePolynomialFactorization=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
