/* Idée Vision — Factorisation univariée réelle de degré borné v1 */
(function(root){"use strict";
const VERSION="1.0.0",EPS=1e-8,MAX_DEGREE=8,MAX_NUMERATOR=100,MAX_DENOMINATOR=100;
const clean=n=>Math.abs(n)<EPS?0:Number(n.toPrecision(12));
function un(n){while(n&&n.type==="group")n=n.expression;return n;}
function trim(a){const out=a.slice();while(out.length>1&&Math.abs(out[out.length-1])<EPS)out.pop();return out.map(clean);}
function add(a,b,s=1){const out=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<out.length;i++)out[i]=clean((a[i]||0)+s*(b[i]||0));return trim(out);}
function mul(a,b){if(a.length+b.length-2>MAX_DEGREE)return {error:"degree_limit_exceeded"};const out=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];return trim(out);}
function scale(a,k){return trim(a.map(v=>clean(v*k)));}
function polynomial(n,variable){
 n=un(n);if(!n)return {error:"missing_expression"};
 if(n.type==="number")return [n.value];
 if(n.type==="variable")return n.name===variable?[0,1]:{error:"multiple_variables"};
 if(n.type==="unit_or_variable")return {error:"ambiguous_unit_symbol"};
 if(n.type==="constant"||n.type==="function"||n.type==="root")return {error:"non_polynomial_node"};
 if(n.type==="unary"){const p=polynomial(n.argument,variable);return p.error?p:n.operator==="-"?scale(p,-1):p;}
 if(n.type!=="binary")return {error:"unsupported_ast_node"};
 const a=polynomial(n.left,variable),b=polynomial(n.right,variable);if(a.error)return a;if(b.error)return b;
 if(n.operator==="+")return add(a,b);if(n.operator==="-")return add(a,b,-1);
 if(["*","×","·"].includes(n.operator))return mul(a,b);
 if(["/","÷"].includes(n.operator)){if(b.length!==1||Math.abs(b[0])<EPS)return {error:"numeric_denominator_required"};return scale(a,1/b[0]);}
 if(n.operator==="^"){if(b.length!==1||!Number.isInteger(b[0])||b[0]<0)return {error:"integer_power_required"};if(b[0]>MAX_DEGREE)return {error:"degree_limit_exceeded"};let out=[1];for(let i=0;i<b[0];i++){out=mul(out,a);if(out.error)return out;}return out;}
 return {error:"unsupported_operator"};
}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a||1;}
function evaluate(p,x){let y=0;for(let i=p.length-1;i>=0;i--)y=y*x+p[i];return y;}
function synthetic(p,r){const n=p.length-1,desc=p.slice().reverse(),q=[desc[0]];for(let i=1;i<n;i++)q[i]=desc[i]+r*q[i-1];const rem=desc[n]+r*q[n-1];return {quotient:trim(q.slice().reverse()),remainder:clean(rem)};}
function rationalCandidates(){
 const out=[0],seen=new Set(["0"]);for(let q=1;q<=MAX_DENOMINATOR;q++)for(let p=-MAX_NUMERATOR;p<=MAX_NUMERATOR;p++){if(!p||gcd(p,q)!==1)continue;const r=p/q,k=String(clean(r));if(!seen.has(k)){seen.add(k);out.push(r);}}
 return out.sort((a,b)=>Math.abs(a)-Math.abs(b)||a-b);
}
const CANDIDATES=rationalCandidates();
function rootTolerance(p,x){let scale=0,pow=1;for(const c of p){scale+=Math.abs(c)*pow;pow*=Math.max(1,Math.abs(x));}return EPS*100*Math.max(1,scale);}
function divideRoot(p,r){const d=synthetic(p,r);return Math.abs(d.remainder)<=rootTolerance(p,r)?d.quotient:null;}
function quadraticRoots(p){
 const [c,b,a]=p,disc=b*b-4*a*c,tol=EPS*100*Math.max(1,b*b,Math.abs(4*a*c));if(disc< -tol)return null;
 const s=Math.sqrt(Math.max(0,disc));if(s<=EPS)return [-b/(2*a),-b/(2*a)];
 const q=-0.5*(b+(b>=0?s:-s));const x1=q/a,x2=c/q;return [Math.min(x1,x2),Math.max(x1,x2)];
}
function expressionFor(r,v){const n=clean(r);return n===0?v:n>0?"("+v+"-"+n+")":"("+v+"+"+Math.abs(n)+")";}
function multiplyAll(factors,remainder){let p=[1];for(const f of factors){p=mul(p,f.coefficients);if(p.error)return p;}return mul(p,remainder);}
function analyze(source,MathModel){
 const raw=String(source==null?"":source),parsed=MathModel&&MathModel.parse?MathModel.parse(raw):null;
 const base={engine:"IdeeVisionUnivariatePolynomialFactorization",version:VERSION,offline:true,source:raw,ready:!!parsed,variable:null,degree:null,status:"not_analyzed",factors:[],remainder:null,reconstructionVerified:false,policy:{externalAIUsed:false,evalUsed:false,realFactorsOnly:true,solutionSetClaimed:false}};
 if(!parsed||parsed.issues.length||parsed.kind!=="equation")return {...base,status:"unsupported_input",issues:[{code:"one_valid_polynomial_equation_required"}]};
 const ast=un(parsed.ast);if(!ast||ast.type!=="binary"||!["=","=="].includes(ast.operator))return {...base,status:"unsupported_input",issues:[{code:"equation_required"}]};
 const vars=parsed.variables.map(x=>x.name).filter((x,i,a)=>a.indexOf(x)===i);
 if(vars.length!==1)return {...base,status:"unsupported_input",issues:[{code:vars.length?"exactly_one_variable_required":"one_variable_required"}]};
 const variable=vars[0],left=polynomial(ast.left,variable),right=polynomial(ast.right,variable);if(left.error||right.error){const code=left.error||right.error;return {...base,variable,status:code==="degree_limit_exceeded"?"degree_limit_exceeded":"unsupported_polynomial",issues:[{code}]};}
 const original=add(left,right,-1),degree=original.length-1;
 if(degree<1)return {...base,variable,degree,status:"constant_or_identity_equation",issues:[{code:"non_positive_polynomial_degree"}]};
 if(degree>MAX_DEGREE)return {...base,variable,degree,status:"degree_limit_exceeded",issues:[{code:"maximum_degree_eight"}]};
 const factors=[];let remainder=original.slice(),steps=0;
 while(remainder.length>1&&steps<MAX_DEGREE){
  let found=null;for(const candidate of CANDIDATES){const q=divideRoot(remainder,candidate);if(q){found={root:candidate,quotient:q};break;}}
  if(!found)break;
  factors.push({kind:"real_linear",root:clean(found.root),coefficients:[clean(-found.root),1],expression:expressionFor(found.root,variable),multiplicity:1,method:"bounded_rational_root_search"});remainder=found.quotient;steps++;
 }
 if(remainder.length===3){const roots=quadraticRoots(remainder);if(roots){for(const rootValue of roots){factors.push({kind:"real_linear",root:clean(rootValue),coefficients:[clean(-rootValue),1],expression:expressionFor(rootValue,variable),multiplicity:1,method:"quadratic_formula"});}remainder=[clean(remainder[2])];}}
 const rebuilt=multiplyAll(factors,remainder),verified=!rebuilt.error&&rebuilt.length===original.length&&rebuilt.every((v,i)=>Math.abs(v-(original[i]||0))<=1e-6*Math.max(1,Math.abs(v),Math.abs(original[i]||0)));
 const complete=verified&&remainder.length===1,status=complete?"fully_factored_over_reals":factors.length?"partially_factored":"no_bounded_real_factor_found";
 return {...base,ready:true,variable,degree,status,factors,remainder:{coefficientsAscending:remainder,degree:remainder.length-1},reconstructionVerified:verified,method:"bounded_rational_root_search_then_quadratic_formula",searchBounds:{numerator:MAX_NUMERATOR,denominator:MAX_DENOMINATOR},issues:complete?[]:[{code:factors.length?"nonlinear_remainder_not_fully_factored":"no_factor_found_within_declared_search"}],policy:{externalAIUsed:false,evalUsed:false,realFactorsOnly:true,solutionSetClaimed:false,exactProof:false}};
}
function diagnostics(){return {name:"Factorisation polynomiale univariée",version:VERSION,offline:true,capabilities:["lecture d'une équation polynomiale à une inconnue","coefficients numériques réels","degré maximal huit","addition, soustraction, multiplication et puissances entières bornées","division par constante numérique non nulle","recherche bornée de racines rationnelles","division synthétique avec contrôle du reste","traitement des racines répétées","factorisation du reste quadratique réel par discriminant","vérification de reconstruction des coefficients","conservation d'un reste non factorisé","aucune IA externe","aucun eval"],limitations:["une équation et une variable uniquement","racines rationnelles recherchées avec numérateur et dénominateur au plus 100","les facteurs irrationnels de degré supérieur à deux ne sont pas isolés","les facteurs complexes ne sont pas restitués","la recherche bornée ne prouve pas l'irréductibilité","les coefficients sont traités numériquement avec tolérance"]};}
const api=Object.freeze({version:VERSION,analyze,diagnostics});root.IdeeVisionPolynomialFactorization=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
