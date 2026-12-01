import fs from'node:fs';
const V='#VALUE!',D='#DIV/0!',R='#REF!',Q='#N/A',U='#NUM!';
const isE=Array.isArray,E=c=>{throw[c]},chk=v=>isE(v)?E(v[0]):v;
function toN(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;chk(v);let s=v.trim(),m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/.exec(s);if(!m)E(V);return m[1]*(m[2]?.01:1)}
function toT(v){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';chk(v);return v.toPrecision(15)*1+''}
function toB(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return!1;chk(v);let s=v.toLowerCase();return s=='true'||(s!='false'&&E(V))}
function ky(v,o){if(v===null)v=typeof o=='number'?0:typeof o=='string'?'':false;return typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0]}
function cmp(a,b,o){let A=ky(a,b),B=ky(b,a),c=A[0]-B[0]||(A[1]<B[1]?-1:A[1]>B[1]?1:0);return o?{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]:c}
function tok(s){let t=[];s.replace(/\s|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(\d+(\.\d*)?|\.\d+)|("(?:[^"]|"")*")|(<=|>=|<>|.)/g,(m,r,w,n,_,q,o)=>{if(r||w||n||q||o)t.push(r?['r',r.replace(/\$/g,'').toUpperCase()]:w?['w',w.toUpperCase()]:n?['n',+n]:q?['s',q.slice(1,-1).replace(/""/g,'"')]:['o',o])});return t}
let RF,m;
function parse(s){RF=[];let T=tok(s),p=0;const nx=()=>T[p++];
function E(b){let t=nx(),l;
if(t[0]=='o'&&'+-'.includes(t[1]))l=t[1]=='-'?['u',E(6)]:E(6)
else if('ns'.includes(t[0]))l=[t[0],t[1]];
else if(t[0]=='r'){let b=T[p]&&T[p][1]==':'?(nx(),nx()[1]):0;if(b){RF.push(...R2(t[1],b,x=>x).flat());l=['R',t[1],b]}else{RF.push(t[1]);l=['r',t[1]]}}
else if(t[0]=='o'&&t[1]=='('){l=E(0);nx()}
else if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')l=['b',t[1]=='TRUE'];else if(T[p]&&T[p][1]=='('){nx();let a=[];while(T[p][1]!=')'){a.push(E(0));if(T[p][1]==',')nx()}nx();l=['c',t[1],a]}else return['x']}
else return['x'];
for(;;){let t=T[p];if(!t||t[0]!='o')break;let o=t[1],bp=o=='%'?7:o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:'<>=<=>='.includes(o)?1:0;if(!bp||bp<b)break;nx();if(o=='%'){l=['%',l];continue}let r=E(bp+1);l=['o',o,l,r]}
return l}
return E(0)}
let cells={},circ={};
function val(r){if(circ[r])return['#CIRC!'];let c=cells[r];if(!c)return null;if(!c.f)return c.v;try{return ev(c.f)}catch(e){return e}}
function R2(a,b,f){let[c0,r0]=[a.charCodeAt(0)-64,+a.slice(1)],[c1,r1]=[b.charCodeAt(0)-64,+b.slice(1)],x0=c0<c1?c0:c1,x1=c0<c1?c1:c0,y0=r0<r1?r0:r1,y1=r0<r1?r1:r0,g=[];for(let r=y0;r<=y1;r++){let w=[];for(let c=x0;c<=x1;c++)w.push(f(String.fromCharCode(64+c)+r));g.push(w)}return g}
function cOf(n){return n[0]=='r'?[val(n[1])]:n[0]=='R'?R2(n[1],n[2],val).flat():null}
function grid(t){if(t[0]!='r'&&t[0]!='R')E(V);return R2(t[1],t[0]=='r'?t[1]:t[2],val)}
function ev(n){switch(n[0]){
case'n':case's':case'b':return n[1];
case'x':E('#NAME?');
case'r':return val(n[1]);
case'%':case'u':{let v=toN(ev(n[1]));return n[0]=='%'?v/100:-v||0}
case'o':{let a=chk(ev(n[2])),b=chk(ev(n[3])),o=n[1];
if(o=='&')return toT(a)+toT(b);
if('<>=<=>='.includes(o))return cmp(a,b,o);
a=toN(a);b=toN(b);
if(o=='/'&&b==0)E(D);if(o=='^'&&a==0&&b<=0)E(b==0?U:D);let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:Math.pow(a,b);if(!isFinite(r))E(U);return r}
case'c':return call(n[1],n[2])}
E(V)}
function lk(v,l,ty){let b=-1;for(let i in l){let c=l[i];if(c===null||isE(c)||typeof c!==typeof v)continue;let d=cmp(c,v);if(ty==0){if(!d)return+i}else if(ty==1){if(d<=0)b=+i;else break}else if(d>=0)b=+i;else break}return b}
const EP=Date.UTC(1899,11,30);
const nA=v=>Math.trunc(toN(v));
const A='SUM1AVERAGE1MIN1MAX1COUNT1CONCAT1IF23LEFT12RIGHT12LEN11VLOOKUP34INDEX23MATCH23DATE33YEAR11MONTH11DAY11';
function fl(a,f){for(let x of a){let c=cOf(x);if(c)for(let v of c)f(v,0);else try{f(ev(x),1)}catch(e){f(e,2)}}}
function call(f,a){
if((m=A.match(f+'(\\d)(\\d)?'))&&(a.length<m[1]||a.length>(m[2]||1e9)))E(V);
if(f=='COUNT'){let n=0;fl(a,(v,w)=>{if(w==2)return;if(w){if(v!==null){try{toN(v);n++}catch(e){}}}else if(typeof v=='number')n++});return n}
if(f=='IF')return toB(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):!1;
if(f=='CONCAT'){let o='';fl(a,(v,w)=>{if(w==2)throw v;o+=toT(v)});return o}
if(f=='LEFT'||f=='RIGHT'||f=='LEN'){let t=toT(ev(a[0]));if(f=='LEN')return t.length;let n=1;if(a.length==2)n=nA(ev(a[1]));if(n<0)E(V);return f=='LEFT'?t.slice(0,n):n==0?'':t.slice(t.length-n)}
if(f=='VLOOKUP'||f=='MATCH'){let v=chk(ev(a[0]));if(v===null)E(Q);let g=grid(a[1]);if(f=='MATCH'){let y=1;if(a.length==3){y=Math.sign(nA(ev(a[2])))}if(g.length>1&&g[0].length>1)E(Q);let i=lk(v,g.flat(),y);if(i<0)E(Q);return i+1}let c=nA(ev(a[2])),p=!0;if(a.length==4)p=toB(ev(a[3]));if(c<1)E(V);if(c>g[0].length)E(R);let i=lk(v,g.map(r=>r[0]),p?1:0);if(i<0)E(Q);return g[i][c-1]}
if(f=='INDEX'){let g=grid(a[0]),H=g.length,W=g[0].length,s=nA(ev(a[1])),r=1,c=1;if(a.length==3){c=nA(ev(a[2]));r=s}else if(H==1&&W>1)c=s;else r=s;if(r<1||c<1)E(V);if(r>H||c>W)E(R);return g[r-1][c-1]}
if(f=='DATE'||f=='YEAR'||f=='MONTH'||f=='DAY'){let s;if(f=='DATE'){let y=nA(ev(a[0])),m=nA(ev(a[1])),d=nA(ev(a[2]));if(y<1900||y>9999)E(U);let t=y*12+m-1,y2=t/12|0;s=(new Date(0).setUTCFullYear(y2,t-y2*12,1)+(d-1)*864e5-EP)/864e5}else s=Math.floor(toN(ev(a[0])));if(s<61||s>2958465)E(U);if(f=='DATE')return s;let d=new Date(EP+s*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){let s=[],t=0;fl(a,(v,w)=>{if(w==2)throw v;if(w)s.push(toN(v));else typeof v=='number'?s.push(v):chk(v)});for(let v of s)t+=v;if(f[0]!='M'&&!isFinite(t))E(U);if(f=='SUM')return t;if(f=='AVERAGE'){if(!s.length)E(D);return t/s.length}return s.length?(f=='MIN'?Math.min(...s):Math.max(...s)):0}
E('#NAME?')}
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(let id of fs.readdirSync(I)){let w=fs.readFileSync(I+'/'+id+'/workbook.txt')+'';cells={};circ={};let F=[];
for(let l of w.slice(0,-1).split('\n')){let[r,c]=l.split('\t');
if(c[0]=='='){cells[r]={f:parse(c.slice(1)),g:RF};F.push(r)}
else cells[r]={v:c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}}
for(let r of F){let s=[r],q=[r];while(q.length){let x=q.pop();for(let y of cells[x].g){if(!cells[y]?.f)continue;if(y==r){circ[r]=1;q=[];break}if(!s.includes(y))s.push(y),q.push(y)}}}
let Y='';for(let r of F){let v=val(r);Y+=r+'\t'+(v===null?0:isE(v)?v[0]:typeof v=='number'?v||0:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',Y)}
