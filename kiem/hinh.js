/* Đo lại hình: dấu vuông phải đúng 90°, độ dài và góc ghi trên hình phải khớp tọa độ, bài chứng minh kéo điểm vẫn đúng */
const{G,HINH,CHUNGMINH,VT,tinhDiem}=require('./nap');let n=0,loi=[];
const so=t=>+String(t).replace(',','.').replace(/[^\d.]/g,'');
const do1=(ten,h,P)=>{let ti=null;for(const[,ds]of h.buoc)for(const v of ds){const p=k=>{if(!P[k])loi.push(ten+' thiếu điểm '+k);return P[k]||[0,0]};
 if(v[0]==='vuong'){n++;const g=VT.goc(p(v[1]),p(v[2]),p(v[3]));if(Math.abs(g-90)>.05)loi.push(`${ten} góc vuông ${v.slice(1)} = ${g.toFixed(2)}`)}
 if(v[0]==='goc'&&/\d/.test(v[4]||'')){n++;const g=VT.goc(p(v[1]),p(v[2]),p(v[3]));if(Math.abs(g-so(v[4]))>.6)loi.push(`${ten} góc ${v[1]}${v[2]}${v[3]} ghi ${v[4]} mà vẽ ${g.toFixed(1)}`)}
 if(v[0]==='do'&&/\d/.test(v[3])){n++;const d=VT.cach(p(v[1]),p(v[2]))/so(v[3]);if(ti===null)ti=d;else if(Math.abs(d/ti-1)>.02)loi.push(`${ten} độ dài ${v[1]}${v[2]} sai tỉ lệ`)}
 if(['doan','tron','thang','nua'].includes(v[0])){p(v[1]);p(v[2]);if(VT.cach(p(v[1]),p(v[2]))<1e-6)loi.push(`${ten} đoạn ${v[1]}${v[2]} bị trùng điểm`)}}};
for(const g of G)if(HINH[g.id])for(let i=0;i<200;i++){const h=HINH[g.id](g.f().p);if(h.khoi)break;do1(g.id,h,tinhDiem(h,{keo:{},goc:i*.7}))}
/* bài chứng minh: kéo điểm vàng tới 300 chỗ */
const thuocTron=(a,o,r)=>Math.abs(VT.cach(a,o)-r)<1e-6;const DK={cm_caoBE:P=>['E','F'].every(k=>thuocTron(P[k],P.I,VT.cach(P.I,P.B))),cm_me:P=>Math.abs(VT.goc(P.M,P.E,P.I)-90)<1e-4,cm_tt:P=>Math.abs(VT.goc(P.O,P.A,P.M)-90)<1e-4&&Math.abs(VT.cach(P.O,P.H)*VT.cach(P.O,P.M)-36)<1e-6,cm_dk:P=>Math.abs(VT.goc(P.A,P.C,P.B)-90)<1e-4,cm_tgv:P=>Math.abs(VT.goc(P.B,P.A,P.C)-90)<1e-4,cm_nua:P=>Math.abs(VT.goc(P.C,P.O,P.D)-90)<1e-4&&Math.abs(VT.cach(P.A,P.C)*VT.cach(P.B,P.D)-36)<1e-6,cm_ah:P=>Math.abs(VT.cach(P.A,P.H)**2-VT.cach(P.B,P.H)*VT.cach(P.C,P.H))<1e-6,cm_day:P=>Math.abs(VT.goc(P.O,P.H,P.A)-90)<1e-3,cm_ic:P=>Math.abs(VT.goc(P.I,P.C,P.O)-90)<1e-4};
for(const k of new Set(CHUNGMINH.map(x=>x.hinh))){const h=HINH[k](),keo={};if(!DK[k]){loi.push('chưa có phép thử cho '+k);continue}let d=0;for(const p of h.keo)keo[p]=typeof h.diem[p]==='function'?0:h.diem[p];
 for(let i=0;i<300;i++){for(const p of h.keo){const q=[(Math.random()-.5)*26,(Math.random()-.5)*22];const cu=keo[p];keo[p]=h.giu?.[p]?h.giu[p](q):q;if(h.hop&&!h.hop(tinhDiem(h,{keo})))keo[p]=cu}const P=tinhDiem(h,{keo});do1(k,h,P);n++;d++;if(!DK[k](P)){loi.push(k+' sai tính chất khi kéo');break}}}
/* hình trong đề thi: kéo tới 300 chỗ, dấu vuông vẫn phải đúng 90° */
for(const k of Object.keys(HINH).filter(x=>/^hp_/.test(x))){const h=HINH[k](),keo={};for(const p of h.keo)keo[p]=typeof h.diem[p]==='function'?h.diem[p]({}):h.diem[p];for(let i=0;i<300;i++){for(const p of h.keo){const q=[(Math.random()-.5)*28,(Math.random()-.5)*24],cu=keo[p];keo[p]=h.giu?.[p]?h.giu[p](q):q;if(h.hop&&!h.hop(tinhDiem(h,{keo})))keo[p]=cu}do1(k,h,tinhDiem(h,{keo}))}}
loi=[...new Set(loi)];console.log('Hình: đo',n,'chỗ, lỗi',loi.length);loi.slice(0,20).forEach(x=>console.log(' -',x));process.exit(loi.length?1:0);
