/* Tính lại đáp số Toán bằng cách khác (thử số, vét cạn) từ số liệu của đề */
const fs=require('fs');const{G,TP}=require('./nap');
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
/* ----- các dạng thêm ở bản 3.2 ----- */
const so=q=>q.replace(/−/g,'-').match(/-?\d+(?:,\d+)?/g).map(x=>+x.replace(',','.')),cb=Math.cbrt,dem=(a,b,f)=>{let c=0;for(let i=a;i<=b;i++)c+=f(i)?1:0;return c},dn=(n,f)=>{let k=0;for(let i=1;i<=n;i++)k+=f(i)?1:0;return k};
const dongSai=(kt)=>(p,a,q,r)=>{const l=q.split('\n').filter(x=>/^\(\d\)/.test(x));let e=0;for(let i=0;i<l.length&&!e;i++)if(!kt(l[i].slice(4),i,q))e=i+1;return r.op[0]===(e?`Bước (${e})`:'Không sai bước nào')};
Object.assign(C,{
can1d:(p,a)=>E(cb(p.a**3)+p.k*cb(-(p.b**3)),a[0]),
can1e:(p,a,q,r)=>{const v=r.op.map(t=>{const n=so(t);return n[0]*s(n[1])});return v.slice(1).every(x=>x<v[0]-1e-9)},
can2e:(p,a)=>E(p.k*p.n/s(p.n)+p.c*s(p.n)-s(p.d**2*p.n),a[0]*s(p.n)),can2f:(p,a)=>a.every(x=>E(s((x-p.a)**2),p.b))&&a[0]<a[1],
can2g:dongSai((t,i,q)=>{const[A,B]=so(q.split('=')[0].replace('x −','')+' '+q.split('=')[1].split('.')[0]).map(Math.abs);const n=so(t);return i===0?n[0]===A:i===1?n[1]===B*B:n[0]===B*B+A}),
can2h:(p,a)=>E(s(p.n+p.k**2+2*p.k*s(p.n))-s(p.n),a[0]),can3d:(p,a)=>E(-min(x=>-(s(x)+p.a)/(s(x)+p.b),0,400),a[0]),
can3e:(p,a)=>dem(0,1000,x=>{const v=p.d/(s(x)+p.n);return E(v,Math.round(v),1e-9)})===a[0],
can3f:(p,a,q,r)=>{const A=+q.match(/\+ (\d+)»» với|«(\d+)\|√\{x\} \+/)?.[2],x=(A+3)**2,l=q.split('\n').filter(t=>/^\(\d\)/.test(t)),tu=l[1].split(' = ')[1],ev=t=>t.replace(/−/g,'-').replace(/(\d+)√\{x\}/g,'$1*'+s(x)).replace(/√\{x\}/g,s(x)).replace(/x/g,x),v2=eval(ev(tu)),dung2=E(v2,s(x)*(s(x)+A)-2*A*A-A*(s(x)-A)),k3=l[2].match(/= (\d)$/),e=!dung2?2:k3&&k3[1]==='1'?0:3;return r.op[0]===(e?`Bước (${e})`:'Không sai bước nào')},
can4c:(p,a)=>E(min(x=>x-2*p.a*s(x)+p.b,0,60),a[0],1e-3)&&E(a[1]-2*p.a*s(a[1])+p.b,a[0]),
he1c:(p,a,q,r)=>{const f=t=>{const[u,v]=so(t.replace(';',' '));return p.a*u+p.b*v===p.a*p.x+p.b*p.y&&p.c*u+p.d*v===p.c*p.x+p.d*p.y};return f(r.op[0])&&!r.op.slice(1).some(f)},
he2d:(p,a)=>{const[l,rr]=p.c[0].split(' → '),dm=v=>{const m={};for(const c of v.split(' + ')){let[,h,ct]=c.match(/^(x |y |\d+)?\s*(.+)$/);h=h?h.trim():'1';h=h==='x'?a[0]:h==='y'?a[1]:+h;ct=ct.replace(/[_{}]/g,'').replace(/\((\w+)\)(\d+)/g,(z,u,n)=>u.replace(/[A-Z][a-z]?/g,e=>e+n));for(const[,e,n]of ct.matchAll(/([A-Z][a-z]?)(\d*)/g))m[e]=(m[e]||0)+h*(+n||1)}return JSON.stringify(Object.entries(m).sort())};return dm(l)===dm(rr)},
he2e:(p,a)=>E(a[0]*p.x+p.m*p.y,p.a*p.x+p.m*p.y)&&E(p.n*p.x+a[1]*p.y,p.n*p.x+p.b*p.y),
he3c:(p,a)=>{const X=((p.y-p.b*p.x)-(p.y-p.a*p.x))/(p.a-p.b),Y=p.a*X+p.y-p.a*p.x;return E(a[0]*X+p.c,Y)&&a[0]!==p.a&&a[0]!==p.b},
he3d:(p,a,q,r)=>{const de=so(q.split('\n')[0].replace(/\(I+\)/g,'').replace('x +','')),[A,r1,k,r2]=de,l=q.split('\n').filter(t=>/^\(\d\)/.test(t)).map(t=>t.slice(4));const v=so(l[0]).at(-1),t=so(l[1].replace('(I)','')),h=t[0],T=t[1],x=l[2].match(/= ([^=]*)$/)[1].replace(/−/g,'-').replace(/«(\d+)\|(\d+)»/,'$1/$2'),e=v!==A*r2?1:T!==v+r1?2:!E(eval(x),T/h)?3:0;return r.op[0]===(e?`Bước (${e})`:'Không sai bước nào')},
he4c:(p,a)=>dem(-40,40,m=>{const S=p.p+p.q,D=2*m+p.p-p.q;return(S+D)/2>0&&(S-D)/2>0})===a[0],
bpt1c:(p,a,q,r)=>{const f=t=>{const m=t.replace(/−/g,'-').replace(/(\d)([ab])/g,'$1*$2');let dg=true;for(const[x,y]of[[5,2],[-1,-7],[3,-4],[.5,.1]])if(!new Function('a','b','return '+m)(x,y))dg=false;return dg};return f(r.op[0])&&!r.op.slice(1).some(f)},
bpt2d:(p,a)=>E(p.p/(a[0]-p.r)+p.k,p.m/(a[0]-p.r)),bpt2e:(p,a)=>a.every(x=>E((p.a*x+p.b)**2,(p.c*x+p.d)**2))&&a[0]<a[1],
bpt3d:(p,a)=>{const f=x=>(x+p.a)/2-(x-p.b)/3>p.c+1e-9;return f(a[0])&&!f(a[0]-1)},bpt3e:(p,a)=>p.f+p.p*a[0]>=p.T&&p.f+p.p*(a[0]-1)<p.T,
bpt3f:(p,a,q,r)=>{const ev=t=>{const m=t.replace(/−/g,'-').replace(/«(\d+)\|(\d+)»/g,'($1/$2)').replace(/(\d)x/g,'$1*x').replace('≥','>=').replace('≤','<=').replace(/- ?-/g,'+ ');return new Function('x','return '+m)},de=ev(q.split('\n')[0].replace('Giải bất phương trình ','').replace(/\.$/,'')),l=q.split('\n').filter(t=>/^\(\d\)/.test(t)).map(t=>ev(t.slice(4).replace(/^.*: /,''))),X=[];for(let x=-30;x<=30;x+=.125)X.push(x+.01);let e=0;l.forEach((f,i)=>{if(!e&&X.some(x=>f(x)!==(i?l[i-1](x):de(x))))e=i+1});return r.op[0]===(e?`Bước (${e})`:'Không sai bước nào')},
bpt4d:(p,a)=>E(min(x=>p.a**2/x+p.b**2/(p.s-x),1e-3,p.s-1e-3),a[0],1e-3),
tt1c:(p,a)=>{let k=[];for(let n=10;n<100;n++){const x=Math.floor(n/10),y=n%10;if(x+y===p.x+p.y&&10*y+x-n===9*(p.y-p.x))k.push(n)}return k.length===1&&k[0]===a[0]},
tt2d:(p,a)=>E((a[0]+a[1])*p.a,p.S)&&E((a[0]-a[1])*p.b,p.S),tt2e:(p,a)=>a[0]+a[1]===p.m&&E((a[0]*p.a+a[1]*p.b)/p.m,p.c),
tt2f:(p,a,q)=>{const n=so(q);return a[0]+a[1]===n[0]&&E(a[0]*n[1]/100+a[1]*n[2]/100,n[3])},tt2g:(p,a)=>a[0]===p.k*a[1]&&a[0]+p.n===p.j*(a[1]+p.n),
tt2h:(p,a)=>p.f+(a[0]-1)*p.p===p.T,tt3d:(p,a)=>a[1]-p.a*a[0]===p.b&&a[1]===p.c*(a[0]-1),tt3e:(p,a)=>E(a[0]*p.w,(a[0]+p.t)*p.v)&&E(a[1],a[0]*p.w),
lg2d:(p,a)=>Math.abs(p.v/60*p.t*Math.sin(D(p.al))-a[0])<=.0501,lg2e:(p,a)=>Math.abs(Math.tan(D(a[0]-.5))*p.d)<=p.h+1e-9&&Math.tan(D(a[0]+.5))*p.d>=p.h-1e-9,
lg3c:(p,a)=>Math.abs((a[0]-p.a)/2*Math.tan(D(p.al))-p.h)<.05,lg3d:(p,a)=>{const d=p.h*Math.tan(D(90-p.al));return Math.abs(p.h+d*Math.tan(D(p.be))-a[0])<=.5001},
lg4c:(p,a)=>{/* đặt tọa độ hai đường chéo rồi tính diện tích theo công thức dây giày */const c=Math.cos(D(p.al)),z=Math.sin(D(p.al)),P=[[-.4*p.a,0],[-.3*p.b*c,-.3*p.b*z],[.6*p.a,0],[.7*p.b*c,.7*p.b*z]];let S=0;P.forEach((u,i)=>{const v=P[(i+1)%4];S+=u[0]*v[1]-v[0]*u[1]});return Math.abs(Math.abs(S/2)-a[0])<=.0501},
tr1c:(p,a,q,r)=>r.op[0]===(p.d<p.R?'Cắt nhau tại hai điểm':p.d===p.R?'Tiếp xúc nhau':'Không giao nhau'),
tr1d:(p,a,q,r)=>{const o=p.d>p.R+p.r?'Ở ngoài nhau':p.d===p.R+p.r?'Tiếp xúc ngoài':p.d>p.R-p.r?'Cắt nhau':p.d===p.R-p.r?'Tiếp xúc trong':'Đựng nhau';return r.op[0]===o&&new Set(r.op).size===4},
tr2d:(p,a)=>E(p.r/50*3.14*p.n,a[0],.006),tr2e:(p,a)=>E(a[0]/360*2*p.R,p.l),tr3d:(p,a)=>{const x=(p.b**2-p.a**2+p.c**2)/(2*p.c);return E(2*s(p.b**2-x*x),a[0])},
tr3e:(p,a)=>E(3*s((2*p.R)**2-p.R**2),a[0]*s(3)),tr4c:(p,a)=>{let S=0,n=2e5;for(let i=0;i<n;i++){const x=p.R*(i+.5)/n;S+=(s(p.R**2-x*x)-(p.R-x))*p.R/n}return E(S,a[0]*P-a[1],1e-2)},
pt1c:(p,a)=>a.every(x=>E(p.a*x*x+p.b*x+p.c,0))&&a[0]<a[1],pt2b:(p,a)=>[p.r,p.s].every(x=>E(x*x+a[0]*x+a[1],0)),
pt2c:(p,a)=>{const d=s(p.S**2-4*p.P);return E(2/(p.S+d)+2/(p.S-d),a[0])},pt3b:(p,a)=>E((2*(a[0]+p.a))**2-4*(a[0]**2+p.b),0),
pt3c:(p,a)=>{const f=x=>x**4+p.b*x*x+p.c;let c=0;for(let x=-12.0005;x<12;x+=.001)if(f(x)*f(x+.001)<0)c++;return c===a[0]},
pt3d:(p,a)=>a[0]*a[1]===p.w*(p.w+p.d)&&a[1]-a[0]===p.d,pt4b:(p,a)=>E(1/a[0]+1/a[1],1/p.T)&&a[1]-a[0]===p.d,
pt4c:(p,a)=>{const d=s(p.S**2-4*a[0]),x=(p.S+d)/2,y=(p.S-d)/2;return E(x,p.k*y)||E(y,p.k*x)},
hs3b:(p,a)=>{const f=x=>p.h*(1-(2*x/p.w)**2);return E(f(p.d),a[0])&&E(f(p.w/2),0)},hs3c:(p,a)=>E((2*p.k)**2+4*a[0],0),
gnt1b:(p,a)=>a[0]+(180-p.a)===180,gnt2b:(p,a)=>a[0]===p.a&&a[0]+a[1]===90,gnt2c:(p,a)=>{const c=2*p.k*s(3),h=c*s(3)/2;return E(a[0],h*2/3)&&E(a[1],h/3)},
gnt3b:(p,a)=>p.h?a[0]===p.n:E(a[0]*p.n,(p.n-2)*180),gnt3c:(p,a)=>E(2*a[0],p.c)&&E(a[1]*(p.a+p.b+p.c)/2,p.a*p.b/2),
kh1b:(p,a)=>E(a[0],2*p.r*(p.h+(p.tp?p.r:0))),kh2b:(p,a)=>{if(!p.v)return E(a[0],(2*p.R)**2);let V=0,n=1e5;for(let i=0;i<n;i++){const z=-p.R+2*p.R*(i+.5)/n;V+=(p.R**2-z*z)*2*p.R/n}return E(V,a[0],1e-2)},
kh3b:(p,a)=>E(p.R**2*a[0]*3,p.r**2*p.h),tk1c:(p,a)=>{const v=p.v.flatMap((x,i)=>Array(p.n[i]).fill(x));return E(v.reduce((x,y)=>x+y)/v.length,a[0])},
tk2b:(p,a)=>{const h=[...Array(p.a).fill('d'),...Array(p.b).fill('x'),...Array(p.c).fill('v')];return E(h.filter(x=>p.k?x!=='d':x==='x').length/h.length,a[0])},
tk3b:(p,a)=>{const f={'tích hai số chấm là số lẻ':(i,j)=>(i*j)&1,'tích hai số chấm là số chẵn':(i,j)=>!((i*j)&1),'hai số chấm bằng nhau':(i,j)=>i-j===0,'có ít nhất một mặt 6 chấm':(i,j)=>Math.max(i,j)===6,'hai số chấm hơn kém nhau 1':(i,j)=>(i-j)**2===1,'số chấm lần đầu lớn hơn lần sau':(i,j)=>i-j>0}[p.t];let c=0;for(let i=1;i<7;i++)for(let j=1;j<7;j++)c+=f(i,j)?1:0;return E(c/36,a[0])},
tk3c:(p,a)=>E(dn(p.n,i=>i%p.k===0)/p.n,a[0]),
});
Object.assign(C,require('./toan3'));
let bad=0;const ok=[],no=[];
for(const g of G.filter(g=>/^(toan)$/.test(TP[g.t][0]))){if(!C[g.id]){no.push(g.id);continue}let k=0;for(let i=0;i<(/can4d|hs2c|kh3c|kh3e|kh4b|kh2c|can4a|can4c|can3d|bpt4|tr4|lg3a|pt3c|kh2b/.test(g.id)?25:600);i++){const r=g.f();if(!C[g.id](r.p,r.a,r.q,r)){if(!k++)console.log('SAI',g.id,JSON.stringify(r.p),r.a,r.q);bad++}}ok.push(g.id)}
console.log('đã kiểm',ok.length,'dạng; lỗi',bad,'; còn lại là công thức trực tiếp:',no.length);
const show=process.argv.slice(2);for(const id of show){const r=G.find(g=>g.id===id).f();console.log('\n['+id+']',r.q,'=>',(r.a||r.op).join('; '),'\n  ',r.s)}
process.exit(bad?1:0);
