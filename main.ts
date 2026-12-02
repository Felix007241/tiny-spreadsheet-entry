import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},U={e:'#NUM!'},D={e:'#DIV/0!'},R={e:'#REF!'},A={e:'#N/A'},N={e:'#NAME?'},C={e:'#CIRC!'};
const IE=v=>v&&v.e;
const NT=/^\s*([+-]?[\d.]+)\s*(%?)\s*$/;
const fin=x=>isFinite(x)?x:U;
const tN=v=>typeof v=='number'?v:v===null?0:IE(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]=='%'?m[1]/100:+m[1]:V)(NT.exec(v));
const tT=v=>typeof v=='string'?v:v===null?'':IE(v)?v:v===true?'TRUE':v===false?'FALSE':+v.toPrecision(15)+'';
const tB=v=>typeof v=='boolean'?v:IE(v)?v:v===null?false:typeof v=='number'?!!v:/^(TRUE|FALSE)$/i.test(v)?/^t/i.test(v):V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const TR=/\s*(\d+\.?\d*|"[^"]*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|[A-Za-z_][\w.]*|<>|<=|>=|[-+*/^&=<>%(),])/y;
const rf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){const T=[];let m;while(m=TR.exec(src))T.push(m[1]);let p=0;
const pr=()=>{const t=T[p++];
if(t[0]>='0'&&t[0]<='9')return[0,+t];
if(t[0]=='"')return[0,t.slice(1,-1).replaceAll('""','"')];
if(/\d/.test(t)){const[a,b=a]=t.replaceAll('$','').split(':').map(rf);return[2,a[0],a[1],b[0]-a[0]+1,b[1]-a[1]+1];}
if(t[0]!='('){const w=t.toUpperCase();if(T[p]!='(')return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[5,w];const a=[];for(p++;T[p]!=')';T[p]==','&&p++)a.push(pe(5));p++;return[4,w,a];}
const e=pe(5);p++;return e;};
const OP='^|*/|+-|&|=<> <= >='.split('|');
const pe=l=>{let a;if(l){a=pe(l-1);while(OP[l-1].includes(T[p])){a=[3,T[p++],a,pe(l-1)];}}else{a=T[p]=='-'||T[p]=='+'?[6,T[p++],pe(0)]:pr();while(T[p]=='%'){p++;a=[7,a];}}return a;};
const t=pe(5);return t;}
for(const id of f.readdirSync(I)){const t=f.readFileSync(I+'/'+id+'/workbook.txt','utf8');
const M={};
for(const l of t.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=rf(ref),x={c,r,ref};if(s[0]=='='){x.f=1;x.a=ps(s.slice(1));}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==''+ +s?+s:s;M[r*32+c]=x;}
const cv=(c,r)=>{const k=r*32+c,x=M[k];if(!x)return null;if(!x.f)return x.v;if(x.busy)return C;if(x.v===undefined){x.busy=1;x.v=ev(x.a)??0;x.busy=0;}return x.v;};
const co=(q,f)=>{const o=[];for(let r=0;r<q[4];r++)for(let c=0;c<(f?1:q[3]);c++)o.push(cv(q[1]+c,q[2]+r));return o;};
const Z=n=>(v=>IE(v)?v:v|0)(tN(ev(n)));
const gx=(a,f)=>{const o=[];for(const x of a){if(x[0]==2){const vs=co(x);if(vs.includes(C))return C;for(const v of vs){if(IE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=tN(ev(x));if(IE(v))return v;o.push(v);}}return f(o);};
const sm=x=>x.reduce((s,v)=>s+v,0);
const lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x==null||IE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!o&&!t)return k;if(t){if(o<=0)f=k;else break;}}return f;};
const sd=([x,y],l)=>{const t=tT(ev(x));if(IE(t))return t;const n=!y?1:Z(y);if(IE(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||1e9);};
const pt=(a,k)=>{let n=Z(a[0]);if(IE(n))return n;if(n<61||n>2958465)return U;const s=new Date((n-25569)*864e5).toJSON().slice(0,10).split('-');return+s[k];};
const pk=(q,r,c)=>{if(r<1||c<1)return V;if(r>q[4]||c>q[3])return R;return cv(q[1]+c-1,q[2]+r-1);};
const F={
SUM:a=>gx(a,x=>fin(sm(x))),
AVERAGE:a=>gx(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>gx(a,x=>x.length?Math.min(...x):0),
MAX:a=>gx(a,x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,x)=>{if(x[0]==2)return n+co(x).filter(v=>typeof v=='number').length;const v=ev(x);return n+(v!==null&&!IE(tN(v))?1:0);},0),
IF:([c,t,e])=>{const v=tB(ev(c));return IE(v)?v:v?ev(t):e===undefined?false:ev(e);},
VLOOKUP:([v,t,c,x])=>{const vv=ev(v);if(IE(vv))return vv;if(vv===null)return A;if(!t||t[0]!=2)return V;const cc=Z(c);if(IE(cc))return cc;const p=!x||tB(ev(x));if(IE(p))return p;if(cc<1)return V;if(cc>t[3])return R;const k=lk(vv,co(t,1),+p);if(k<0)return A;return pk(t,k+1,cc);},
INDEX:([t,r,c])=>{if(!t||t[0]!=2)return V;let rr=Z(r);if(IE(rr))return rr;let cc=1;if(c){cc=Z(c);if(IE(cc))return cc;}else if(t[4]==1&&t[3]>1){cc=rr;rr=1;}return pk(t,rr,cc);},
MATCH:([v,t,x])=>{const vv=ev(v);if(IE(vv))return vv;if(vv===null)return A;if(!t||t[0]!=2)return V;let ty=!x?1:Z(x);if(IE(ty))return ty;ty=Math.sign(ty);if(t[4]>1&&t[3]>1)return A;const k=lk(vv,co(t),ty);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]==2?co(x):[ev(x)]){const t=tT(v);if(IE(t))return t;s+=t;}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:([x])=>(t=>IE(t)?t:t.length)(tT(ev(x))),
DATE:([y,m,d])=>{const p=[Z(y),Z(m),Z(d)];for(const v of p)if(IE(v))return v;const[yy,mm,dd]=p;if(yy<1900||yy>9999)return U;const s=Date.UTC(yy,mm-1,dd)/864e5+25569;if(s<61||s>2958465)return U;return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{if(!n)return V;const[k,a,b,c]=n;switch(k){
case 0:return a;
case 2:return cv(a,b);
case 5:return N;
case 6:return a=='+'?ev(b):(x=>IE(x)?x:-x)(tN(ev(b)));
case 7:return(x=>IE(x)?x:x/100)(tN(ev(a)));
case 4:return F[a]?F[a](b):N;
default:return bn(a,ev(b),ev(c));}};
const bn=(op,a,b)=>{
if(op=='&')return(s=>IE(s)?s:(t=>IE(t)?t:s+t)(tT(b)))(tT(a));
if(op[0]>'/'&&op[0]!='^'){if(IE(a))return a;if(IE(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=tN(a);if(IE(x))return x;const y=tN(b);if(IE(y))return y;
return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):op=='/'?y==0?D:fin(x/y):x==0&&y<=0?(y==0?U:D):x**y!==x**y?U:fin(x**y);};
const fm=v=>IE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?'"'+v+'"':''+v;
let out='';
for(const g of Object.values(M))if(g.f)out+=g.ref+'\t'+fm(cv(g.c,g.r))+'\n';
f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',out);}
