import{readFileSync as a,readdirSync as b,mkdirSync as c,writeFileSync as d}from"node:fs"
const A=process.argv[2]||"/input",B=process.argv[3]||"/output",$=-2209161600000
const V0="#VALUE!",D0="#DIV/0!",N0="#NUM!",R0="#REF!",A0="#N/A",M0="#NAME?",C0="#CIRC!"
let K=[],i=0,rf,cl={},fc=[],fr=[],cc={}
function U(v){
if(typeof v=="number")return v
if(typeof v=="boolean")return v?1:0
if(v===null)return 0
let s=v.trim()
if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/.test(s))throw V0
return s.endsWith("%")?Number(s.slice(0,-1))/100:Number(s)
}
function X(v){
if(typeof v=="string")return v
if(v===null)return""
if(typeof v=="boolean")return v?"TRUE":"FALSE"
return""+ +v.toPrecision(15)
}
function T(v){
if(typeof v=="boolean")return v
if(typeof v=="number")return v!==0
if(v===null)return false
let s=v.toLowerCase()
if(s=="true"||s=="false")return s=="true"
throw V0
}
function KP(v){return typeof v=="number"?[0,v]:typeof v=="string"?[1,v.toLowerCase()]:[2,v?1:0]}
function KD(a,b){let x=KP(a),y=KP(b);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0)}
const w2=(o,d)=>o=="="?d==0:o=="<>"?d!=0:o=="<"?d<0:o==">"?d>0:o=="<="?d<=0:d>=0
const bl=(v,w)=>v===null?(typeof w=="number"?0:typeof w=="string"?"":false):v
function H(o,a,b){
let x=U(a),y=U(b)
if(o=="/"&&y==0)throw D0
if(o=="^"&&x==0){if(y==0)throw N0;if(y<0)throw D0}
let r={"+":x+y,"-":x-y,"*":x*y,"/":x/y,"^":x**y}[o]
if(!isFinite(r))throw N0
return r||0
}
function S(x){
K=[]
let R=/ +|(\d+\.?\d*)|"((?:""|[^"])*)"|\$?([A-Za-z])\$?(\d+)|([A-Za-z]+)|(<>|<=|>=|.)/g,m
while(m=R.exec(x)){
let j=[1,2,3,5,6].find(q=>m[q]!==undefined)
if(j==3)K.push(["r",m[3].toUpperCase().charCodeAt(0)-65,+m[4]-1]);
else if(j)K.push([["n","s",0,0,"w","o"][j-1],j==1?+m[1]:j==2?m[2].replace(/""/g,'"'):m[j]])
}
K.push(["e"])
}
const n=()=>K[i++],o=t=>K[i][0]=="o"&&K[i][1]==t
const OP=["=,<>,<,>,<=,>=","&","+,-","*,/","^",""]
function G(l){
let x=l>4?Y():G(l+1),t
while((t=K[i])[0]=="o"&&OP[l].split(",").includes(t[1])){n();x=["o",t[1],x,G(l+1)]}
return x
}
function Y(){
if(o("-")||o("+")){let q=n()[1];return["u",q,Y()]}
let v=F()
while(o("%")){n();v=["p",v]}
return v
}
function F(){
let t=n()
if(t[0]=="n"||t[0]=="s")return t
if(t[0]=="r"){
if(o(":")){n();let b=n(),g=["g",t[1],t[2],b[1],b[2]];for(let k of RA(g)[0])rf.push(k);return g}
rf.push(t[1]+","+t[2])
return t
}
if(t[0]=="w"){
let w=t[1].toUpperCase()
if(w=="TRUE"||w=="FALSE")return["l",w=="TRUE"]
if(o("(")){n();let a=[];if(!o(")")){a.push(G(0));while(o(",")){n();a.push(G(0))}}n();return["c",w,a]}
return["m"]
}
if(t[1]=="("){let q=G(0);n();return q}
return["m"]
}
function V(k){
if(cc[k])throw C0
if(!(k in cl))return null
let c=cl[k]
if(Array.isArray(c)){cl[k]=E(c);return cl[k]}
return c
}
function RA(a){
if(a[0]=="r")return[[a[1]+","+a[2]],a[1],a[2],1,1]
if(a[0]!="g")return null
let c1=Math.min(a[1],a[3]),r1=Math.min(a[2],a[4]),w=Math.abs(a[3]-a[1])+1,h=Math.abs(a[4]-a[2])+1,q=[]
for(let r=r1;r<r1+h;r++)for(let c=c1;c<c1+w;c++)q.push(c+","+r)
return[q,c1,r1,w,h]
}
function L(l,v,ty){
let last=-1
for(let j=0;j<l.length;j++){
let c=l[j]
if(c===null||typeof c!=typeof v)continue
let d=KD(c,v)
if(ty==0?d==0:ty==1?d<=0:d>=0){if(ty==0)return j;last=j}else if(ty)break
}
return ty==0?-1:last
}
function I(a){return Math.trunc(U(E(a)))}
function E(n){
switch(n[0]){
case"n":case"s":case"l":return n[1]
case"m":throw M0
case"r":return V(n[1]+","+n[2])
case"g":throw V0
case"p":return H("/",U(E(n[1])),100)
case"u":return n[1]=="+"?E(n[2]):(-U(E(n[2])))||0
case"o":{
let a=E(n[2]),b=E(n[3])
if(n[1]=="&")return X(a)+X(b)
if(OP[0].split(",").includes(n[1])){a=bl(a,b);b=bl(b,a);return w2(n[1],KD(a,b))}
return H(n[1],a,b)
}
case"c":return J(n)
}
}
function GA(a,m){
let r=RA(a)
if(r){let cs=r[0];return m?cs.map(k=>X(V(k))).join(""):cs.map(k=>V(k)).filter(v=>typeof v=="number")}
let v=E(a)
return m?X(v):[U(v)]
}
function J(n){
let nm=n[1],A=n[2],ar=(l,h)=>{if(A.length<l||A.length>h)throw V0}
switch(nm){
case"IF":ar(2,3);if(T(E(A[0])))return E(A[1]);return A.length==3?E(A[2]):false
case"SUM":case"AVERAGE":case"MIN":case"MAX":
var Ls=A.flatMap(a=>GA(a,0)),s=Ls.reduce((a,b)=>a+b,0)
if(!isFinite(s))throw N0
if(nm=="SUM")return s||0
if(nm=="AVERAGE"){if(!Ls.length)throw D0;return(s/Ls.length)||0}
return(Ls.length?(nm=="MIN"?Math.min(...Ls):Math.max(...Ls)):0)||0
case"COUNT":
ar(1,999)
var c=0
for(var a of A){
var r=RA(a)
if(r){for(var k of r[0]){try{if(typeof V(k)=="number")c++}catch{}}}
else{try{var v=E(a);if(typeof v=="number"||typeof v=="boolean"||typeof v=="string"&&(U(v),1))c++}catch{}}
}
return c
case"CONCAT":ar(1,999);return A.map(a=>GA(a,1)).join("")
case"LEFT":case"RIGHT":
ar(1,2)
var t=X(E(A[0])),nn=1
if(A.length==2)nn=I(A[1])
if(nn<0)throw V0
if(nm=="LEFT")return t.slice(0,nn)
return nn==0?"":t.slice(-nn)
case"LEN":ar(1,1);return X(E(A[0])).length
case"DATE":
ar(3,3)
var y=I(A[0]),m=I(A[1]),d=I(A[2])
if(y<1900||y>9999)throw N0
var sc=Math.round((Date.UTC(y,m-1,d)-$)/864e5)
if(sc<61||sc>2958465)throw N0
return sc
case"YEAR":case"MONTH":case"DAY":
ar(1,1)
var se=Math.floor(U(E(A[0])))
if(se<61||se>2958465)throw N0
var dt=new Date($+se*864e5)
return nm=="YEAR"?dt.getUTCFullYear():nm=="MONTH"?dt.getUTCMonth()+1:dt.getUTCDate()
case"VLOOKUP":
ar(3,4)
var vv=E(A[0])
if(vv===null)throw A0
var b=RA(A[1])
if(!b)throw V0
var col=I(A[2]),ap=true
if(A.length==4)ap=T(E(A[3]))
if(col<1)throw V0
if(col>b[3])throw R0
var ix=L(b[0].filter((_,j)=>j%b[3]==0).map(k=>V(k)),vv,ap?1:0)
if(ix<0)throw A0
return V((b[1]+col-1)+","+(b[2]+ix))
case"INDEX":
ar(2,3)
var bb=RA(A[0])
if(!bb)throw V0
var row=1,col=1
if(A.length==2){
var x=I(A[1])
if(x<1)throw V0
if(bb[4]==1&&bb[3]>1){if(x>bb[3])throw R0;col=x}else{if(x>bb[4])throw R0;row=x}
}else{
var xx=I(A[1])
if(xx<1)throw V0
if(xx>bb[4])throw R0
row=xx
var yy=I(A[2])
if(yy<1)throw V0
if(yy>bb[3])throw R0
col=yy
}
return V((bb[1]+col-1)+","+(bb[2]+row-1))
case"MATCH":
ar(2,3)
var vm=E(A[0])
if(vm===null)throw A0
var bm=RA(A[1])
if(!bm)throw V0
var ty=1
if(A.length==3){var xt=I(A[2]);ty=xt>0?1:xt<0?-1:0}
if(bm[4]>1&&bm[3]>1)throw A0
var im=L(bm[0].map(k=>V(k)),vm,ty)
if(im<0)throw A0
return im+1
}
throw M0
}
for(let id of b(A).sort()){
let t=a(A+"/"+id+"/workbook.txt")+""
cl={};fc=[];fr=[];cc={}
for(let line of t.split("\n")){
if(!line)continue
let[q,g]=line.split("\t")
let c=q.charCodeAt(0)-65,r=+q.slice(1)-1,k=c+","+r
if(g[0]=="="){rf=[];S(g.slice(1));i=0;cl[k]=G(0);cl[k].r=rf;fc.push(k);fr.push(q)}
else cl[k]=g[0]=="'"?g.slice(1):g=="TRUE"||g=="FALSE"?g=="TRUE":/^-?\d+(\.\d+)?$/.test(g)?+g:g
}
let eg={}
for(let k of fc)eg[k]=cl[k].r.filter(t=>cl[t]&&cl[t].r)
for(let k of fc){
let s={[k]:1},q=[...eg[k]]
while(q.length){let z=q.pop();if(z==k){cc[k]=1;break}if(s[z])continue;s[z]=1;q.push(...eg[z])}
}
let o=""
for(let j=0;j<fc.length;j++){
let v
try{v=V(fc[j])}catch(e){v={e}}
o+=fr[j]+"\t"+(v&&typeof v=="object"?v.e:typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?(v?"TRUE":"FALSE"):"0")+"\n"
}
c(B+"/"+id,{recursive:true})
d(B+"/"+id+"/values.txt",o)
}
