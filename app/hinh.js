/* ===== Bộ vẽ hình học phẳng =====
   Một hình mô tả bằng: diem (điểm: tọa độ, hoặc hàm tính từ điểm khác), keo (điểm kéo được), quay ([tâm, tay nắm]: kéo tay nắm thì cả hình xoay, số đo giữ nguyên),
   buoc: [[lời, [nét vẽ...]]...]. Bước thứ ba là true thì chỉ hiện khi chữa bài.
   Nét vẽ: ['doan',A,B,kiểu] ['thang',A,B,kiểu] ['tron',O,A] ['tronr',O,r] ['nua',A,B] ['cung',O,A,B] ['da',A,B,C..] ['vuong',A,H,B] ['goc',A,O,B,chữ] ['do',A,B,chữ,lệch] ['diem',A..] */
const MH={muc:'#17151f',do:'#c8172b',xanh:'#1f5fe0',la:'#0b6b3a',cam:'#c2500a',nhat:'#8b879c'};
const VT={cong:(a,b)=>[a[0]+b[0],a[1]+b[1]],tru:(a,b)=>[a[0]-b[0],a[1]-b[1]],nhan:(a,k)=>[a[0]*k,a[1]*k],dai:a=>Math.hypot(a[0],a[1]),giua:(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],vong:a=>[-a[1],a[0]],
 don:a=>{const d=Math.hypot(a[0],a[1])||1;return[a[0]/d,a[1]/d]},cach:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),
 /* chân đường vuông góc từ p xuống ab; giao hai đường thẳng ab, cd */
 chan:(p,a,b)=>{const u=VT.tru(b,a),t=((p[0]-a[0])*u[0]+(p[1]-a[1])*u[1])/(u[0]**2+u[1]**2);return VT.cong(a,VT.nhan(u,t))},
 giao:(a,b,c,d)=>{const r=VT.tru(b,a),s=VT.tru(d,c),m=r[0]*s[1]-r[1]*s[0];if(Math.abs(m)<1e-9)return a;const q=VT.tru(c,a),t=(q[0]*s[1]-q[1]*s[0])/m;return VT.cong(a,VT.nhan(r,t))},
 goc:(a,o,b)=>{const u=VT.tru(a,o),v=VT.tru(b,o);return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/(VT.dai(u)*VT.dai(v)))))*180/Math.PI},
 cuc:(r,d)=>[r*Math.cos(d*Math.PI/180),r*Math.sin(d*Math.PI/180)]};
const tinhDiem=(h,tt)=>{const P={};for(const[k,v]of Object.entries(h.diem))P[k]=tt?.keo?.[k]||(typeof v==='function'?v(P):v);if(h.quay&&tt?.goc){const o=P[h.quay[0]],c=Math.cos(tt.goc),s=Math.sin(tt.goc);for(const k in P){const[x,y]=VT.tru(P[k],o);P[k]=[o[0]+x*c-y*s,o[1]+x*s+y*c]}}return P};
const khungHinh=(h,P)=>{const xs=[],ys=[],them=(p,r=0)=>{xs.push(p[0]-r,p[0]+r);ys.push(p[1]-r,p[1]+r)};Object.values(P).forEach(p=>them(p));for(const[,n]of h.buoc)for(const v of n){if(v[0]==='tron')them(P[v[1]],VT.cach(P[v[1]],P[v[2]]));if(v[0]==='tronr')them(P[v[1]],v[2])}
 if(h.quay){const o=P[h.quay[0]],tr=h.buoc.flatMap(b=>b[1]).filter(v=>/^tron/.test(v[0])).map(v=>VT.cach(P[v[1]],o)+(v[0]==='tronr'?v[2]:VT.cach(P[v[1]],P[v[2]]))),r=Math.max(...Object.values(P).map(p=>VT.cach(p,o)),...tr);xs.length=ys.length=0;them(o,r)}let x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,k=Math.max(...ys)-y;const l=Math.max(w,k)*.13;return{x:x-l,y:y-l,w:w+2*l,h:k+2*l}};
const veHinh=(el,h,o={})=>{const tt={keo:{},goc:0};for(const k of h.keo||[])tt.keo[k]=h.diem[k].slice();const K=khungHinh(h,tinhDiem(h,tt)),RM=o.rong||400,CM=o.cao||310,ti=Math.min(RM/K.w,CM/K.h),W=Math.round(K.w*ti),H=Math.round(K.h*ti);let den=o.den??h.buoc.length,dang=false;
 const X=p=>[(p[0]-K.x)*ti,H-(p[1]-K.y)*ti],n1=x=>Math.round(x*10)/10;
 const ve1=()=>{const P=tinhDiem(h,tt),Q={};for(const k in P)Q[k]=X(P[k]);const lop=['','',''],co=new Set(),doanV=[],tam=Object.values(Q).reduce((a,b)=>VT.cong(a,b),[0,0]).map(v=>v/Object.keys(Q).length);
  const net=(k,d)=>`stroke="${MH[k?.mau]||MH.muc}" stroke-width="${k?.day||2.6}" ${k?.net?'stroke-dasharray="8 6"':''} stroke-linecap="round" fill="none"`;
  h.buoc.forEach(([,ds,chua],i)=>{if(i>=den||(chua&&!o.chua))return;const moi=i===den-1&&o.sang&&dang;for(const v of ds){const[k,a,b,c,d]=v,g=moi?' class="nmoi"':'';
   if(k==='doan'||k==='thang'){let p=Q[a],q=Q[b];if(k==='thang'){const u=VT.don(VT.tru(q,p));p=VT.cong(p,VT.nhan(u,-28));q=VT.cong(q,VT.nhan(u,28))}lop[1]+=`<path${g} d="M${n1(p[0])} ${n1(p[1])}L${n1(q[0])} ${n1(q[1])}" ${net(c)}/>`;doanV.push([p,q]);co.add(a).add(b)}
   else if(k==='tron'||k==='tronr'){const r=k==='tron'?VT.cach(Q[a],Q[b]):b*ti,m=k==='tron'?c:c;lop[0]+=`<circle${g} cx="${n1(Q[a][0])}" cy="${n1(Q[a][1])}" r="${n1(r)}" ${net(m).replace('fill="none"',`fill="${m?.nen||'#eef3fe'}" fill-opacity=".7"`)}/>`;co.add(a)}
   else if(k==='nua'||k==='cung'){let p,q,r,lon=0;if(k==='nua'){p=Q[a];q=Q[b];r=VT.cach(p,q)/2}else{p=Q[b];q=Q[c];r=VT.cach(Q[a],p)}lop[1]+=`<path${g} d="M${n1(p[0])} ${n1(p[1])}A${n1(r)} ${n1(r)} 0 ${lon} 1 ${n1(q[0])} ${n1(q[1])}" ${net(k==='nua'?c:d)}/>`}
   else if(k==='da')lop[0]+=`<path${g} d="M${v.slice(1).filter(x=>typeof x==='string').map(x=>Q[x].map(n1).join(' ')).join('L')}Z" fill="#fff3a6" stroke="none"/>`;
   else if(k==='vuong'){const u=VT.nhan(VT.don(VT.tru(Q[a],Q[b])),13),w=VT.nhan(VT.don(VT.tru(Q[c],Q[b])),13),m=Q[b];lop[1]+=`<path${g} d="M${VT.cong(m,u).map(n1).join(' ')}L${VT.cong(VT.cong(m,u),w).map(n1).join(' ')}L${VT.cong(m,w).map(n1).join(' ')}" ${net({day:1.8})}/>`}
   else if(k==='goc'){const u=VT.don(VT.tru(Q[a],Q[b])),w=VT.don(VT.tru(Q[c],Q[b])),r=v[5]||26,p=VT.cong(Q[b],VT.nhan(u,r)),q=VT.cong(Q[b],VT.nhan(w,r)),s=u[0]*w[1]-u[1]*w[0]>0?1:0;lop[1]+=`<path${g} d="M${p.map(n1).join(' ')}A${r} ${r} 0 0 ${s} ${q.map(n1).join(' ')}" ${net({mau:'do',day:2.4})}/>`;if(d){let m=VT.don(VT.cong(u,w));if(VT.dai(VT.cong(u,w))<.05)m=VT.vong(u);const z=VT.cong(Q[b],VT.nhan(m,r+19));lop[2]+=chuH(z,d,MH.do,16)}}
   else if(k==='do'){const m=VT.giua(Q[a],Q[b]),u=VT.don(VT.tru(Q[b],Q[a]));let z=VT.vong(u);if(!d&&(m[0]+z[0]*9-tam[0])**2+(m[1]+z[1]*9-tam[1])**2<(m[0]-z[0]*9-tam[0])**2+(m[1]-z[1]*9-tam[1])**2)z=VT.nhan(z,-1);if(d<0)z=VT.nhan(z,-1);const l=11+String(c).length*3.4*Math.abs(z[0]);lop[2]+=chuH(VT.cong(m,VT.nhan(z,l+5)),c,MH.xanh,16)}
   else if(k==='diem')v.slice(1).forEach(x=>co.add(x))}});
  const keo=new Set([...(h.keo||[]),...(h.quay?[h.quay[1]]:[])]);
  for(const k of co){if(k[0]==='_')continue;const p=Q[k],hu=VT.dai(VT.tru(p,tam))<6?[.7,-.7]:VT.don(VT.tru(p,tam)),z=choNhan(p,hu,doanV,Object.entries(Q).filter(e=>e[0]!==k&&co.has(e[0])).map(e=>e[1])),kd=keo.has(k)&&!o.im;lop[2]+=`<circle ${kd?`class="keo" data-p="${k}"`:''} cx="${n1(p[0])}" cy="${n1(p[1])}" r="${kd?8:4.5}" fill="${kd?'#ffe23d':MH.muc}" stroke="${MH.muc}" stroke-width="${kd?2.6:0}"/>`+chuH(z,h.ten?.[k]??k,MH.muc,19,800)}
  svg.innerHTML=lop.join('')};
 /* chỗ đặt tên điểm: xoay quanh điểm, lấy hướng xa các đường nhất, ưu tiên phía ngoài hình */
 const choNhan=(p,hu,ds,dk)=>{let tot=-1e9,z;for(let i=0;i<16;i++){const u=[Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)],c=VT.cong(p,VT.nhan(u,20));let g=22;for(const[a,b]of ds)g=Math.min(g,cachDoan(c,a,b));for(const q of dk)g=Math.min(g,VT.cach(c,q)*.8);const d=Math.min(g,15)+(u[0]*hu[0]+u[1]*hu[1])*3.5-(c[0]<9||c[1]<9||c[0]>W-9||c[1]>H-9?20:0);if(d>tot){tot=d;z=c}}return z};
 const cachDoan=(p,a,b)=>{const u=VT.tru(b,a),l=u[0]**2+u[1]**2||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*u[0]+(p[1]-a[1])*u[1])/l));return VT.cach(p,VT.cong(a,VT.nhan(u,t)))};
 const chuH=(p,t,m,s,w=600)=>`<text x="${n1(p[0])}" y="${n1(p[1])}" text-anchor="middle" dominant-baseline="central" font-size="${s}" font-weight="${w}" fill="${m}" paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">${esc(t)}</text>`;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('role','img');svg.setAttribute('aria-label','Hình vẽ: '+h.buoc.filter(b=>!b[2]||o.chua).map(b=>b[0]).join('. '));svg.setAttribute('class','hinhve');el.replaceChildren(svg);ve1();
 let nam=null;const toi=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width/ti+K.x,(H-(e.clientY-r.top)*H/r.height)/ti+K.y]};
 svg.addEventListener('pointerdown',e=>{const p=e.target.dataset?.p;if(!p)return;nam=p;svg.setPointerCapture(e.pointerId);e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!nam)return;const m=toi(e);if(h.quay&&nam===h.quay[1]){const P=tinhDiem(h,{keo:tt.keo}),g=P[h.quay[0]],a=P[nam];tt.goc=Math.atan2(m[1]-g[1],m[0]-g[0])-Math.atan2(a[1]-g[1],a[0]-g[0])}else{const l=.04;const q=[Math.max(K.x+K.w*l,Math.min(K.x+K.w*(1-l),m[0])),Math.max(K.y+K.h*l,Math.min(K.y+K.h*(1-l),m[1]))],cu=tt.keo[nam];tt.keo[nam]=h.giu?.[nam]?h.giu[nam](q,tinhDiem(h,tt)):q;if(h.hop&&!h.hop(tinhDiem(h,tt)))tt.keo[nam]=cu}o.khiKeo?.();ve1()});
 svg.addEventListener('pointerup',()=>nam=null);svg.addEventListener('pointercancel',()=>nam=null);
 return{den:(n,s)=>{den=n;dang=!!s;ve1()},so:h.buoc.filter(b=>!b[2]||o.chua).length}};
/* Hộp hình kèm nút dựng từng bước. chua: đang chữa bài, hiện cả nét phụ */
const layHinh=x=>{const f=HINH[x.hinh?.k||x.id];if(!f)return null;try{return f(x.hinh?.p||x.tham||{})}catch(e){return null}};
const hopHinh=(el,x,o={})=>{const h=layHinh(x);if(!h)return false;if(h.khoi){el.innerHTML=`<div class="hh3" id="h3"></div><p class="mo nho">${h.chu}</p>`;if(!KHOI.hinhKhoi(el.firstChild,h.khoi))el.firstChild.remove();return true}
 el.innerHTML='<div class="hhv"></div><p class="hhc" aria-live="polite"></p><div class="hang hhn" style="justify-content:center"><button type="button" class="phu nhoh" data-b="-1" aria-label="Bước trước">Lùi</button><button type="button" class="phu nhoh" data-b="0">Dựng từng bước</button></div>';
 const c=el.querySelector('.hhc'),r=veHinh(el.querySelector('.hhv'),h,{...o,sang:1}),bs=h.buoc.filter(b=>!b[2]||o.chua),n=bs.length;let i=n;const[lui,nut]=el.querySelectorAll('button');const co=h.keo?.length||h.quay;
 const xem=()=>{r.den(i,i<n);lui.hidden=i>=n||i<=1;nut.textContent=i>=n?(o.chua?'Xem dựng từng bước':'Dựng lại từng bước'):'Bước tiếp';c.textContent=i>=n?(co?'Kéo điểm vàng để xem hình thay đổi.':''):`Bước ${i}/${n}. ${bs[i-1][0]}.`};
 nut.onclick=()=>{i=i>=n?1:i+1;o.khiKeo?.();xem()};lui.onclick=()=>{i--;xem()};if(n<2)el.querySelector('.hhn').hidden=true;xem();return true};
