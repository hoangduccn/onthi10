/* Soát máy ra đề Toán: tính lại từng mẫu bằng cách khác, cộng điểm, thử tọa độ cho mọi khẳng định hình học */
const N=require('./nap');let hong=0;const dat=(t,c,x)=>{if(!c){hong++;if(hong<25)console.log('  HỎNG  '+t,x===undefined?'':JSON.stringify(x).slice(0,400))}};
const E=(a,b,t=1e-6)=>Math.abs(a-b)<t;
/* đổi ký hiệu của đề thành biểu thức JS để tính thử */
const js=s=>{let r=s.replace(/−/g,'-').replace(/·/g,'*');for(let i=0;i<6;i++)r=r.replace(/«([^«»|]*)\|([^«»|]*)»/g,'(($1)/($2))');return r.replace(/√\{x\}/g,'S').replace(/(\d|\))\s*(S|\()/g,'$1*$2').replace(/(\d)x/g,'$1*x').replace(/(\)|S)(?=S|\()/g,'$1*')};
const tinh=(s,x)=>new Function('x','S','return '+js(s))(x,Math.sqrt(x));
const so=s=>(s.replace(/−/g,'-').match(/-?\d+(?:,\d+)?/g)||[]).map(x=>+x.replace(',','.')),ps=s=>{const m=s.replace(/−/g,'-').match(/(-?)«(\d+)\|(\d+)»|-?\d+/);return m[2]?(m[1]?-1:1)*m[2]/m[3]:+m[0]};
const m=(k,id)=>N.DT_[k].find(z=>z.id===id),lap=(k,id,n,f)=>{for(let i=0;i<n;i++){const r=m(k,id).f();try{f(r,r.y)}catch(e){dat(k+' '+id+' lỗi '+e.message,false,r.y.map(y=>y.q))}}};
/* điểm từng phần */
const DM={tk:1,xs:.5,bt:1.5,tt1:1,tt2:1,vi:.5,kg:1,hp:3,tu:.5};
for(const k in N.DT_)for(const z of N.DT_[k])for(let i=0;i<60;i++){const r=z.f(),t=r.y.reduce((s,y)=>s+y.b.reduce((a,b)=>a+b[0],0),0);dat(`${k} ${z.id}: tổng điểm`,E(t,DM[k]),t);const c=(r.mo||'')+r.y.map(y=>y.q+y.b.map(b=>b[1]).join()).join();dat(`${k} ${z.id}: chữ hỏng`,!/undefined|NaN|Infinity|\[object|\+ −|− −|(?<![,\d])1√|(?<![,\d])1x\b/.test(c),c.match(/.{0,30}(undefined|NaN|Infinity|\[object|\+ −|− −|(?<![,\d])1√|(?<![,\d])1x\b).{0,20}/)?.[0])}
/* biểu thức chứa căn: B đúng bằng kết quả chứng minh, ý cuối thử bằng vét cạn */
const X=[.37,2.2,5.5,12.7,30.1,77];
for(const z of N.DT_.bt)lap('bt',z.id,150,(r,y)=>{const{o,k}=r,A=o.A,B=o.B,P=x=>tinh(A,x)*tinh(o.deB,x);for(const x of X){dat('bt B '+o.deB,E(tinh(o.deB,x),tinh(B,x)),r.mo);dat('bt quy đồng',E(tinh(o.quy.slice(4),x),tinh(B,x)),o.quy)}
 dat('bt A',E(tinh(A,k*k),ps(y[0].b[1][1].split('= ').at(-1))),y[0].b[1][1]);const t=y[2].b.map(b=>b[1]).join(' '),lo=o.u?0:1,het=[];
 if(z.id==='bang'){const v=ps(y[2].q.split('P = ').at(-1)),x=so(y[2].b[1][1])[0];dat('bt bằng',E(P(x),v),r.mo)}
 if(z.id==='nguyen'){for(let x=lo;x<4000;x++)if(x!==o.a**2&&E(P(x),Math.round(P(x)),1e-9))het.push(x);dat('bt nguyên',JSON.stringify(so(t.split('{').at(-1)))===JSON.stringify(het.sort((a,b)=>a-b))||JSON.stringify(so(t.split('{').at(-1)).sort((a,b)=>a-b))===JSON.stringify(het),[t,het])}
 if(z.id==='moix'){const v=t.split('x ∈ {')[1].split('}')[0].split('; ').map(ps),ra=new Set();for(let s=o.u?0:.001;s<60;s+=.001){}const p0=o.m/o.a;for(let n=2;n<=o.m+1;n++){/* giải (s+m)/(s+a)=n */const s=(o.m-n*o.a)/(n-1);if(s<0||(!o.u&&s===0)||E(s,o.a))continue;ra.add(n)}dat('bt mọi x',v.length===ra.size&&v.every(x=>E(P(x),Math.round(P(x)),1e-9)),[t,[...ra]])}
 if(z.id==='batpt'){const q=y[2].q,v=ps(q.split(/[<>]/)[1]),lon=q.includes('>');let c=0;for(let x=lo;x<20000;x++)if(x!==o.a**2&&(lon?P(x)>v+1e-12:P(x)<v-1e-12))c++;dat('bt đếm',c===so(y[2].b[1][1].split('Có ')[1])[0],[t,c])}
 if(z.id==='cuctri'){let g=/lớn/.test(y[2].q)?-1/0:1/0;for(let x=0;x<900;x+=.05)if(!E(x,o.a**2,1e-3))g=/lớn/.test(y[2].q)?Math.max(g,P(x)):Math.min(g,P(x));dat('bt cực trị',E(g,ps(y[2].b[1][1].split('là ').at(-1)),1e-6),[t,g])}
 if(z.id==='soSanh')dat('bt so sánh',X.every(x=>(P(x)>1)===y[2].b[1][1].endsWith('P > 1.')),t)});
/* Viète: tính thẳng từ nghiệm */
for(const z of N.DT_.vi)lap('vi',z.id,200,(r,y)=>{const{S,P,f,v}=r.kt,d=Math.sqrt(S*S-4*P),a=(S+d)/2,b=(S-d)/2;dat('vi '+z.id,d>0&&E(f(a,b),v,1e-6),y[0].q);if(/m =/.test(y[0].b[1][1])||/Q =|T =/.test(y[0].b[1][1]))dat('vi kết quả '+z.id,(z.id==='timm'?E(ps(y[0].b[1][1].split(', m = ')[1]),P):z.id==='gapdoi'?E(ps(y[0].b[1][1].split('= ')[2]),P):E(ps(y[0].b[1][1].split('= ').at(-1)),v)),y[0].b[1][1])});
/* tối ưu: dò trên lưới */
for(const z of N.DT_.tu)lap('tu',z.id,60,(r,y)=>{const{f,x,T}=r.kt,hi=x*2.2+1;let b=1/0,x0;for(let i=1;i<40000;i++){const t=hi*i/40000;if(z.id==='tongnghich'&&t>=so(y[0].q.split('x + y =')[1])[0])break;if(f(t)<b){b=f(t);x0=t}}dat('tu '+z.id,E(b,T,Math.abs(T)*1e-4+1e-4)&&E(x0,x,.02*x+.01),[y[0].q,b,T,x0,x])});
/* lập phương trình: thay đáp số vào các dữ kiện đọc lại từ đề */
const DS=(y)=>so(y[0].b[3][1]);
lap('tt1','kehoach',200,(r,y)=>{const[a,b,t,,S]=so(y[0].q),x=DS(y).at(-1);dat('kehoach',a*x+b*(x+t)===S,y[0].q)});
lap('tt1','vuotmuc',200,(r,y)=>{const[S,a,b,T]=so(y[0].q),[u,v]=DS(y);dat('vuotmuc',u+v===S&&E(u*(1+a/100)+v*(1+b/100),T),y[0].q)});
lap('tt1','chuyendong',200,(r,y)=>{const[S,t,d]=so(y[0].q),[u,v]=DS(y);dat('chuyendong',(u+v)*t===S&&u-v===d,y[0].q)});
lap('tt1','lamchung',200,(r,y)=>{const n=so(y[0].q),[T,a,b,p,q]=n,x=DS(y).at(-2),z=DS(y).at(-1);dat('lamchung',E(1/x+1/z,1/T)&&E(a/x+b/z,p/q),[y[0].q,x,z])});
lap('tt1','canuoc',200,(r,y)=>{const[a,S,b,s]=so(y[0].q),[u,v]=DS(y);dat('canuoc',a*(u+v)===S&&b*(u-v)===s,y[0].q)});
lap('tt2','muahang',200,(r,y)=>{const n=so(y[0].q.replace(/9B/,'').replace(/\.(?=\d)/g,'')),[u,v]=DS(y);dat('muahang',u+v===n[0]&&u*n[1]+v*n[2]===n[3],y[0].q)});
lap('tt2','giamgia',200,(r,y)=>{const n=so(y[0].q.replace(/\.(?=\d)/g,'')),[u,v]=DS(y);dat('giamgia',u+v===n[0]&&E(u*(1-n[1]/100)+v*(1-n[2]/100),n[3]),y[0].q)});
lap('tt2','tiengui',200,(r,y)=>{const n=so(y[0].q),[u,v]=DS(y);dat('tiengui',u+v===n[0]&&E(u*n[1]/100+v*n[2]/100,n[3]),y[0].q)});
lap('tt2','dungdich',200,(r,y)=>{const n=so(y[0].q),[u,v]=DS(y);dat('dungdich',u+v===n[2]&&E((u*n[0]+v*n[1])/n[2],n[3]),y[0].q)});
lap('tt2','manhdat',200,(r,y)=>{const n=so(y[0].q.replace('m^{2}','')),[u,v]=DS(y),d=(u-n[1])*(v+n[2])-u*v;dat('manhdat',2*(u+v)===n[0]&&Math.abs(d)===n[3]&&(d>0)===/tăng \d/.test(y[0].q.split('diện tích')[1]),y[0].q)});
/* thống kê, xác suất: đọc bảng hoặc đếm lại */
const hang=q=>q.match(/⟦([^⟧]*)⟧/)[1].split('⏎').map(r=>r.split('¦'));
lap('tk','ghepnhom',200,(r,y)=>{const f=hang(r.mo)[1].slice(1).map(Number),h=hang(r.mo)[0],n=so(r.mo.split('của ')[1])[0],nh=y[0].q.split('nhóm ')[1].slice(0,-1),i=h.indexOf(nh)-1;dat('ghepnhom',f.reduce((a,b)=>a+b)===n&&E(so(y[0].b[1][1]).at(-1),f[i]/n*100)&&E(so(y[1].b[1][1]).at(-1),f.filter((_,j)=>so(h[j+1])[0]>=so(y[1].q.split('từ ')[1])[0]).reduce((a,b)=>a+b)/n*100),r.mo)});
lap('tk','othieu',200,(r,y)=>{const h=hang(r.mo),n=so(r.mo.split('của ')[1])[0],mm=so(y[0].b[0][1]).at(-1),f=h[1].slice(1).map(x=>x==='m'?mm:+x);dat('othieu',f.reduce((a,b)=>a+b)===n&&E(f.reduce((s,x,i)=>s+x*h[0][i+1],0)/n,so(y[1].b[1][1]).at(-1)),r.mo)});
lap('tk','quat',200,(r,y)=>{const n=so(r.mo)[0],f=hang(r.mo)[1].slice(1,4).map(x=>parseInt(x));dat('quat',f.reduce((a,b)=>a+b)+so(y[0].b[0][1]).at(-1)===100&&so(y[0].b[1][1]).at(-1)===n*f[0]/100&&E(so(y[1].b[0][1]).at(-1),f[1]*3.6)&&so(y[1].b[1][1]).at(-1)===n*(f[0]-f[1])/100,r.mo)});
const phanSo=s=>ps(s.match(/(«\d+\|\d+»|\b1)\.$/)?.[0]||s);
lap('xs','bong',300,(r,y)=>{const q=y[0].q,n=so(q)[0],nt=x=>{let c=0;for(let i=1;i<=x;i++)c+=x%i===0;return c===2},f=/chẵn/.test(q)?x=>x%2===0:/chia hết cho 3/.test(q)?x=>x%3===0:/nguyên tố/.test(q)?nt:/chia hết cho 5/.test(q)?x=>x%5===0:/hai chữ số/.test(q)?x=>x>9:x=>x%3===1;let c=0;for(let i=1;i<=n;i++)c+=f(i)?1:0;dat('bong',E(c/n,phanSo(y[0].b[1][1])),[q,c,n,y[0].b])});
lap('xs','chonban',200,(r,y)=>{const[a,b]=so(y[0].q),v=[...Array(a).fill(0),...Array(b).fill(1)];let c=0,n=0;v.forEach((p,i)=>v.forEach((q,j)=>{if(i<j){n++;c+=(p===q)===/cùng giới/.test(y[0].q)}}));dat('chonban',E(c/n,phanSo(y[0].b[1][1])),y[0].q)});
lap('xs','haitui',200,(r,y)=>{const[a,b,c,d]=so(y[0].q);dat('haitui',E(1-(a*c+b*d)/((a+b)*(c+d)),phanSo(y[0].b[1][1])),y[0].q)});
/* hình khối: tính lại thể tích bằng cộng lát mỏng */
const lat=(r,a,b,n=4000)=>{let V=0;for(let i=0;i<n;i++)V+=r(a+(b-a)*(i+.5)/n)**2*(b-a)/n;return V*3.14},so1=s=>so(s.replace(/(\d)\.(?=\d{3})/g,'$1'));
lap('kg','xo',100,(r,y)=>{const n=so(r.mo),[a,R,h]=n,V=lat(z=>a+(R-a)*z/h,0,h),B=so(y[1].q)[0],k=so(y[1].b[1][1])[0];dat('xo',Math.abs(V-so1(y[0].b[1][1])[0])<=1.2&&k*V/1000>=B&&(k-1)*V/1000<B,[r.mo,V])});
lap('kg','cocbi',100,(r,y)=>{const[R,H,h]=so(r.mo),[n,b]=so(y[1].q),up=n*lat(z=>Math.sqrt(b*b-z*z),-b,b)/(3.14*R*R);dat('cocbi',E(so(y[0].b[1][1])[0],3.14*R*R*h,.006)&&Math.abs(so(y[1].b[0][1]).at(-1)-up)<.051&&h+up<H,[r.mo,up])});
lap('kg','nonla',60,(r,y)=>{const[d,h]=so(r.mo),l=so(y[0].b[0][1]).at(-1);dat('nonla',E(l*l,h*h+d*d/4)&&E(so(y[0].b[1][1].replace('^{2}','')).at(-1),3.14*d/2*l,.06),r.mo)});
lap('kg','bonnuoc',60,(r,y)=>{const[a,h]=so(r.mo),V=3.14*a*a*h+lat(z=>Math.sqrt(a*a-z*z),-a,a);dat('bonnuoc',Math.abs(so1(y[1].b[1][1]).at(-1)-V*1000)<1,[r.mo,V])});
lap('kg','lonsua',60,(r,y)=>{const[d,h]=so(r.mo);dat('lonsua',E(so(y[0].b[1][1])[0],3.14*d*d/4*h,.006),r.mo)});
lap('kg','docat',60,(r,y)=>{const[a,h]=so(r.mo),V=lat(z=>a*z/h,0,h),c=so(y[1].q)[0],k=so(y[1].b[1][1])[0];dat('docat',Math.abs(V-so(y[0].b[1][1])[0])<.006&&k*c>=V&&(k-1)*c<V,[r.mo,V])});
/* ----- hình phẳng: dựng tọa độ theo đúng đề, thử nhiều vị trí ----- */
const V=N.VT,g=V.goc,c=V.cach,tron4=(...p)=>{/* mọi điểm cùng thuộc đường tròn qua ba điểm đầu */const[a,b,d]=p,A=b[0]-a[0],B=b[1]-a[1],C=d[0]-a[0],D=d[1]-a[1],e=A*(a[0]+b[0])+B*(a[1]+b[1]),f=C*(a[0]+d[0])+D*(a[1]+d[1]),G=2*(A*(d[1]-b[1])-B*(d[0]-b[0])),o=[(D*e-B*f)/G,(A*f-C*e)/G];return p.every(q=>E(c(o,q),c(o,a),1e-6))},thang=(a,b,d)=>Math.abs((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]))<1e-6,vg=(a,b,d,e)=>Math.abs((b[0]-a[0])*(e[0]-d[0])+(b[1]-a[1])*(e[1]-d[1]))<1e-6,ss=(a,b,d,e)=>Math.abs((b[0]-a[0])*(e[1]-d[1])-(b[1]-a[1])*(e[0]-d[0]))<1e-6;
const cat=(o,r,a,b)=>{/* hai giao điểm của đường thẳng ab với (o; r) */const h=V.chan(o,a,b),u=V.don(V.tru(b,a)),t=Math.sqrt(Math.max(0,r*r-c(o,h)**2));return[V.cong(h,V.nhan(u,-t)),V.cong(h,V.nhan(u,t))]};
const tt=(o,r,m)=>{const d=c(o,m),a=Math.atan2(m[1]-o[1],m[0]-o[0]),b=Math.acos(r/d);return[1,-1].map(s=>V.cong(o,[r*Math.cos(a+s*b),r*Math.sin(a+s*b)]))};
const cuc=V.cuc,R=6,O=[0,0],ng=(a,b)=>a+(b-a)*Math.random();
const HP={
trucTam(){const A=cuc(R,ng(104,120)),B=cuc(R,ng(-160,-145)),C=cuc(R,ng(-35,-15)),D=V.chan(A,B,C),Ee=V.chan(B,A,C),Ff=V.chan(C,A,B),H=V.giao(B,Ee,C,Ff),K=V.nhan(A,-1),M=V.giua(B,C);return[c(A,B)<c(A,C),tron4(B,C,Ee,Ff),E(c(A,Ee)*c(A,C),c(A,Ff)*c(A,B)),E(g(Ff,Ee,A),g(C,B,A),1e-6),thang(H,M,K),E(c(A,H),2*c(O,M)),E(g(A,B,K),90,1e-5),thang(A,D,H)]},
catTuyen(){const M=[ng(10,14),0],[A,B]=tt(O,R,M),q=cuc(R,ng(150,170)),[x,y]=cat(O,R,M,q),[C,D]=c(M,x)<c(M,y)?[x,y]:[y,x],I=V.giua(C,D),H=V.giao(O,M,A,B);return[tron4(M,A,O,I),E(c(M,A)**2,c(M,C)*c(M,D)),E(g(M,A,C),g(M,D,A),1e-5),E(c(M,A)**2,c(M,H)*c(M,O)),E(g(M,H,C),g(M,D,O),1e-5)]},
duongKinh(){const A=[-R,0],B=[R,0],C=cuc(R,ng(40,80)),H=[C[0],0],I=V.giua(A,C),M=V.giao(O,I,A,[-R,5]),K=V.giao(M,B,C,H),Nn=V.giao(B,C,A,[-R,5]);return[tron4(C,H,O,I),vg(M,C,C,O),E(c(O,I)*c(O,M),R*R),E(c(M,A),c(M,Nn)),E(c(C,K),c(H,K))]},
hinhChuNhat(){const A=[0,0],B=[ng(4,6),0],C=[0,ng(7,10)],H=V.chan(A,B,C),I=V.nhan(H,.5),r=c(A,I),D=[H[0],0],Ee=[0,H[1]],M=V.giua(B,C);return[E(c(I,D),r),E(c(I,Ee),r),E(c(A,D)*c(A,B),c(A,Ee)*c(A,C)),E(c(A,D)*c(A,B),c(A,H)**2),vg(A,M,D,Ee),E(g(A,Ee,D),g(H,A,C),1e-5)]},
nuaDuongTron(){const A=[-R,0],B=[R,0],M=cuc(R,ng(50,130)),T=V.cong(M,V.vong(M)),C=V.giao(A,[-R,5],M,T),D=V.giao(B,[R,5],M,T),Ee=V.giao(O,C,A,M),Ff=V.giao(O,D,B,M);return[tron4(A,C,M,O),E(g(C,O,D),90,1e-5),E(c(A,C)*c(B,D),R*R),ss(Ee,Ff,A,B),E(c(Ee,Ff),R)]},
tiepTuyenA(){const A=cuc(R,ng(100,120)),B=cuc(R,ng(-160,-145)),C=cuc(R,ng(-35,-15)),Ee=V.chan(B,A,C),Ff=V.chan(C,A,B),H=V.giao(B,Ee,C,Ff),S=V.giao(Ee,Ff,B,C);return[c(A,B)<c(A,C),tron4(A,Ee,H,Ff),E(c(S,Ee)*c(S,Ff),c(S,B)*c(S,C),1e-5),vg(O,A,Ee,Ff),E(g(S,Ff,B),g(S,C,Ee),1e-5),E(g(A,Ff,Ee),g(A,C,B),1e-5)]},
diemCoDinh(){const h=ng(8,10),H=[0,-h],r=[];for(const x of[ng(2,5),ng(6,9)]){const M=[x,-h],[A,B]=tt(O,R,M),K=V.giao(O,M,A,B),I=V.giao(A,B,O,H);r.push(tron4(M,A,O,B,H),E(c(O,K)*c(O,M),R*R),E(c(O,I),R*R/h))}return r},
dayVuongGoc(){const A=[-R,0],B=[R,0],h=ng(1,4),C=[h,Math.sqrt(R*R-h*h)],D=[h,-C[1]],H=[h,0],e=cuc(R,ng(8,Math.atan2(C[1],h)*180/Math.PI-8)),K=V.giao(A,e,C,D);return[tron4(B,e,K,H),E(c(A,K)*c(A,e),c(A,H)*c(A,B)),E(c(A,C)**2,c(A,H)*c(A,B)),E(g(A,e,C),g(A,e,D),1e-5)]},
tamGiacVuong(){const A=[0,0],B=[0,ng(5,9)],C=[ng(6,11),0],o=V.giua(A,C),D=V.chan(A,B,C),e=V.giua(A,B),K=V.giao(o,e,A,D);return[E(c(o,D),c(o,A)),E(c(A,B)**2,c(B,D)*c(B,C)),vg(e,D,D,o),ss(o,e,B,C),E(c(o,K)*c(o,e),c(A,C)**2/4)]},
haiDuongTron(){const A=[0,ng(3,5)],B=[0,-A[1]],o=[-ng(2,4),0],i=[ng(4.5,7),0],C=V.tru(V.nhan(o,2),A),D=V.tru(V.nhan(i,2),A),e=cat(i,c(i,A),A,C).sort((p,q)=>c(q,A)-c(p,A))[0],f=cat(o,c(o,A),A,D).sort((p,q)=>c(q,A)-c(p,A))[0];return[thang(C,B,D),ss(o,i,C,D),vg(o,i,A,B),tron4(C,D,e,f),!E(c(e,A),0)]}};
for(const z of N.DT_.hp){dat('thiếu phép thử '+z.id,!!HP[z.id]);for(let i=0;i<200&&HP[z.id];i++){const k=HP[z.id]();k.forEach((v,j)=>dat(`hình ${z.id}, khẳng định ${j+1}`,v))}const h=N.HINH[z.f().hinh];dat('thiếu hình '+z.id,!!h)}
/* cả đề */
const gan=[];const khac=new Set();for(let i=0;i<300;i++){const D=N.raDeToan({gan});gan.push(...D.dung);dat('đề đủ 10 điểm',D.diem===10&&D.phut===120&&D.cau.map(c=>c.d).join()==='1.5,1.5,2.5,4,0.5',D.cau.map(c=>c.d));khac.add(D.dung.join());const t=N.vietDeToan(D)+N.vietGiaiToan(D);dat('chữ trong đề',!/undefined|NaN/.test(t))}
for(const bo of[['pt2','gnt','khoi','tk','hamso'],['tk'],['pt2','khoi']])for(let i=0;i<40;i++){const D=N.raDeToan({pham:t=>!bo.includes(t)});dat('đề theo phần đã học',!D.cau.some(c=>c.ph.some(p=>p.y.some(y=>bo.includes(y.t))))&&D.diem<10&&D.diem>=5,D.diem)}
let to=1;for(const k in N.DT_)to*=N.DT_[k].length;
console.log(`máy ra đề Toán: ${Object.values(N.DT_).reduce((a,b)=>a+b.length,0)} mẫu, ${to.toLocaleString('vi')} cách ghép chưa kể đổi số; 300 đề liền nhau có ${khac.size} cách ghép khác nhau; lỗi ${hong}`);process.exit(hong?1:0);
