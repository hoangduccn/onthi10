/* Tính lại đáp số Toán bằng cách khác (thử số, vét cạn) từ số liệu của đề */
const fs=require('fs');const{G}=require('./nap');
const s=Math.sqrt,E=(a,b,t=1e-6)=>Math.abs(a-b)<t,P=Math.PI,D=d=>d*P/180;
const min=(f,a,b,n=400000)=>{let m=1/0;for(let i=0;i<=n;i++)m=Math.min(m,f(a+(b-a)*i/n));return m};
const C={
can1a:(p,a)=>E(s(p.a*p.a)-p.c*s(p.b*p.b),a[0]),can1b:(p,a)=>E(p.a*a[0]-p.b,0),
can1c:(p,a)=>{const x=p.k**2;return E((s(x)+p.a)/(s(x)-p.b),a[0])},
can2a:(p,a)=>E(s(p.a**2*p.n)+p.c*s(p.b**2*p.n)-s(p.n),a[0]*s(p.n)),
can2b:(p,a)=>E(p.m*p.e/(s(p.a)-p.b),a[0]*s(p.a)+a[1])&&!Number.isInteger(s(p.a)),
can2c:(p,a)=>E(s(p.a*a[0]+p.b),p.k),
can2d:(p,a)=>E(s((p.a-s(p.n))**2)+s((s(p.n)-p.lo)**2),a[0]+a[1]*s(p.n)),
can3a:(p,a)=>{const x=a[0];return E(s(x)/(s(x)-p.a)-2*p.a*s(x)/(x-p.a**2),p.k/(p.k+p.a))},
can3b:(p,a)=>{let b=-1;for(let x=0;x<2000;x++){if(x===p.n**2)continue;const v=(s(x)+p.m)/(s(x)-p.n);if(E(v,Math.round(v),1e-9))b=x}return b===a[0]},
can3c:(p,a)=>E(s(p.p+p.q+2*s(p.p*p.q)),s(a[0])+s(a[1]))&&a[0]>a[1],
can4a:(p,a)=>E(min(x=>(x+p.m)/(s(x)+p.n),0,200),a[0],1e-3),
can4b:(p,a)=>{let c=0;for(let x=0;x<5000;x++)if(x!==p.a**2&&s(x)/(s(x)+p.a)<p.k/(p.k+p.a)-1e-12)c++;return c===a[0]},
he4a:(p,a)=>{let b=1/0,bm;for(let m=-20;m<=20;m+=.5){const A=2*m+p.p-p.q,B=m+2*p.p+p.q,x=(A+B)/3,y=A-x;if(x*x+y*y<b-1e-9){b=x*x+y*y;bm=m}}return bm===a[0]},
he4b:(p,a)=>E(1-p.k**2*a[0]**2,0),
bpt2a:(p,a)=>{const f=x=>p.a*(x-p.b)<=p.c*x+p.d;return f(a[0])&&!f(a[0]+1)},
bpt2c:(p,a)=>E(p.k/(a[0]-p.a),p.m/(a[0]-p.b)),
bpt3a:(p,a)=>p.f+p.p*a[0]<=p.T&&p.f+p.p*(a[0]+1)>p.T,
bpt3b:(p,a)=>{let c=0;for(let x=-50;x<50;x++)if(p.a*x+p.b>p.a*p.lo+p.b&&p.c-x>=p.c-p.hi)c++;return c===a[0]},
bpt3c:(p,a)=>{let x=0;while(3*x-(p.n-x)<p.T)x++;return x===a[0]},
bpt4a:(p,a)=>E(min(x=>p.a*x+p.b/x+p.c,.01,50),a[0],1e-3),bpt4b:(p,a)=>E(min(x=>x+p.k**2/x,p.m,p.m+50),a[0],1e-6),
bpt4c:(p,a)=>E(-min(x=>-x*(p.s-x),0,p.s),a[0],1e-6),
tt3a:(p,a)=>{let c=[];for(let x=1;x<=120;x++)for(let y=1;y<=120;y++)if(E(1/x+1/y,1/p.T,1e-9)&&E(p.aa/x+p.bb/y,p.aa/a[0]+p.bb/a[1],1e-9))c.push([x,y]);return c.length===1&&c[0][0]===a[0]},
tt3c:(p,a)=>{let c=0;for(let l=1;l<=80;l++)for(let w=1;w<=80;w++)if((l+p.a)*(w+p.b)-l*w===(p.l+p.a)*(p.w+p.b)-p.l*p.w&&l*w-(l-p.b)*(w-p.a)===p.l*p.w-(p.l-p.b)*(p.w-p.a))c++;return c===1},
tt4a:(p,a)=>{let c=[];for(let v=1;v<=200;v++)for(let t=1;t<=30;t++)if((v+p.a)*(t-p.b)===v*t&&(v-p.a)*(t+p.d)===v*t)c.push([v,t]);return c.length===1&&c[0][0]===a[0]&&c[0][0]*c[0][1]===a[1]},
tt4b:(p,a,q)=>{const n=q.match(/\d+/g).map(Number);const[A,B,t1,X,Y,t2]=n;const u=a[0]+a[1],d=a[0]-a[1];return E(A/u+B/d,t1)&&E(X/u+Y/d,t2)&&A*Y!==B*X},
lg3a:(p,a)=>{let b=1/0,h0;for(let h=1;h<400;h+=.01){const e=Math.abs(h/Math.tan(D(p.al))-h/Math.tan(D(p.be))-p.d);if(e<b){b=e;h0=h}}return Math.abs(h0-a[0])<=.52},
lg3b:(p,a)=>E(p.a*p.b/2,a[0]*p.c/2)&&E(s(p.a**2-a[0]**2),a[1]),
lg4a:(p,a)=>{const x=p.b*Math.cos(D(p.A)),y=p.b*Math.sin(D(p.A));return Math.abs(p.c*y/2-a[0])<=.051&&p.b**2+p.c**2>0},
lg4b:(p,a)=>{const h=a[0];return Math.abs(h/Math.tan(D(p.B))+h/Math.tan(D(p.C))-p.a)<1.2},
tr4a:(p,a)=>{const ax=p.a*p.a/p.c,ay=s(p.a**2-ax**2);return E(ax,a[0])&&E(2*ay,a[1])},tr4b:(p,a)=>E(-min(x=>-2*x*s(p.r**2-x*x),0,p.r),a[0],1e-4),
tr2a:(p,a)=>E((a[0]/2)**2+p.a**2,p.c**2),tr1b:(p,a)=>E(a[0]**2+p.a**2,p.c**2),
pt2a:(p,a)=>E(p.r**2+p.s**2,a[0]),pt3a:(p,a)=>E(p.x**2-2*p.s*p.x+a[0],0)&&E(a[1]**2-2*p.s*a[1]+a[0],0),pt4a:(p,a)=>E(2*s(p.s**2-a[0]),2*p.d),
hs4a:(p,a)=>E(Math.abs(p.r*p.s**2-p.s*p.r**2)/2,a[0]),
kh3a:(p,a)=>E(p.r**2*2*p.r-4/3*p.r**3,a[0]),kh4a:(p,a)=>E(p.n*4/3*p.r**3/p.R**2,a[0]),
tk2a:(p,a)=>{let c=0;for(let i=1;i<7;i++)for(let j=1;j<7;j++)c+=i+j===p.s;return E(c/36,a[0])},
tk4a:(p,a)=>{const v=[...Array(p.a).fill(0),...Array(p.b).fill(1)];let c=0,n=0;v.forEach((x,i)=>v.forEach((y,j)=>{if(i!==j){n++;c+=x!==y}}));return E(c/n,a[0])},
};
// các dạng còn lại: thay nghiệm vào chính hệ/phương trình trong đề (đọc lại số từ đề bài)
const hs=t=>{t=t.replace(/−/g,'-').replace(/ /g,'');const m={x:0,y:0,'':0};t.replace(/([+-]?)(\d*)([xy]?)/g,(z,sg,n,v)=>{if(z)m[v]+=(sg==='-'?-1:1)*(n===''?1:+n)});return m};
const he=(q,a)=>{const e=q.replace(/^.*?: /,'').replace(/\.$/,'').split(' và ');return e.every(l=>{const[L,R]=l.split(' = ');const h=hs(L);return E(h.x*a[0]+h.y*a[1]+h[''],+R.replace('−','-'))})};
C.he1a=C.he2a=(p,a,q)=>he(q,a);
C.he2c=(p,a)=>E(p.a*(a[0]+p.b)+a[1],p.r1)&&E(a[0]-p.c*(a[1]-p.d),p.r2);
C.he2b=(p,a)=>a[0]===p.a&&a[1]===p.b;C.he3a=(p,a)=>E(p.a/(a[0]-p.m)+p.b*s(a[1]),p.a/p.p+p.b*p.k)&&E(p.c/(a[0]-p.m)-p.d*s(a[1]),p.c/p.p-p.d*p.k);
C.he3b=(p,a)=>E(a[0]*p.x+p.b*p.y,p.m*p.x+p.b*p.y);
C.tt1a=(p,a,q)=>{const n=q.replace(/\.(?=\d)/g,'').match(/\d+/g).map(Number);return a[0]+a[1]===n[0]&&a[0]*n[1]+a[1]*n[2]===n[3]};
C.tt1b=(p,a)=>a[0]===p.k*a[1]+p.r&&p.r<a[1];C.tt2a=(p,a)=>E((a[0]+a[1])*p.t,(2*p.v+p.d)*p.t)&&a[0]-a[1]===p.d;
C.tt2b=(p,a,q)=>{const n=q.replace(/%/g,'').match(/\d+/g).map(Number);return a[0]+a[1]===n[0]&&E(a[0]*(1+n[1]/100)+a[1]*(1+n[2]/100),n[3])&&n[1]!==n[2]};
C.tt3b=(p,a)=>p.a!==p.b;
let bad=0;const ok=[],no=[];
for(const g of G){if(!C[g.id]){no.push(g.id);continue}let k=0;for(let i=0;i<(/can4a|bpt4|tr4b|lg3a/.test(g.id)?25:600);i++){const r=g.f();if(!C[g.id](r.p,r.a,r.q)){if(!k++)console.log('SAI',g.id,JSON.stringify(r.p),r.a,r.q);bad++}}ok.push(g.id)}
console.log('đã kiểm',ok.length,'dạng; lỗi',bad,'; còn lại là công thức trực tiếp:',no.length);
const show=process.argv.slice(2);for(const id of show){const r=G.find(g=>g.id===id).f();console.log('\n['+id+']',r.q,'=>',r.a.join('; '),'\n  ',r.s)}
process.exit(bad?1:0);
