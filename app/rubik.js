/* ===== Rubik: một khối 3D dùng chung, biết chọn câu theo tình huống và nhớ câu đã nói ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$('#app');
const itDong=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const danhDau=(el,type,color,o={})=>{if(!el)return;try{RoughNotation.annotate(el,{type,color,animate:!itDong(),animationDuration:600,strokeWidth:2.5,padding:4,...o}).show()}catch(e){}};
const phao=()=>{if(itDong())return;try{confetti({particleCount:120,spread:85,origin:{y:.65},colors:['#e0202c','#ff8a1c','#ffe23d','#ffffff','#12a150','#1f5fe0'],disableForReducedMotion:true})}catch(e){}};
let KH=null,ANHK={};
const BUOC=['Cross','F2L 1','F2L 2','OLL','PLL','AUF'],BUOCD=['Cross','F2L hai cặp đầu','F2L hai cặp sau','OLL','PLL','AUF, xong khối'];
const tuanSo=()=>Math.max(0,Math.round((dauTuan(Date.now())-dauTuan(S.made||Date.now()))/(7*NG))),vanTuan=()=>KHOI.van(tuanSo());
const datBuoc=n=>{if(!KH)return;KH.datLai();KH.ngay(KHOI.dao(vanTuan().slice(n).join(' ')))};
const moKhoi=()=>{try{KH=KHOI.tao();for(const k of['chao','vui','ngac','nghi','thuong','cuoi']){datBuoc(3);ANHK[k]=KH.anh(k,360,{z:1})}}catch(e){KH=null}};
const matPhang=k=>`<svg viewBox="0 0 120 120" width="180" role="img" aria-label="khối rubik">${['#12a150','#ffe23d','#e0202c','#1f5fe0','#12a150','#ff8a1c','#fff','#12a150','#ffe23d'].map((c,i)=>`<rect x="${8+i%3*35}" y="${8+(i/3|0)*35}" width="33" height="33" rx="6" fill="${c}" stroke="#17151f" stroke-width="3"/>`).join('')}<circle cx="44" cy="52" r="13" fill="#fff" stroke="#17151f" stroke-width="2"/><circle cx="76" cy="52" r="13" fill="#fff" stroke="#17151f" stroke-width="2"/><circle cx="46" cy="53" r="6"/><circle cx="74" cy="53" r="6"/><path d="M44 80Q60 ${/vui|tap|cuoi/.test(k)?100:90} 76 80" fill="none" stroke="#17151f" stroke-width="5" stroke-linecap="round"/></svg>`;
const anhKhoi=k=>ANHK[k]?`<img src="${ANHK[k]}" alt="">`:matPhang(k);
const matCua=k=>k==='tap'?'vui':k;
/* đưa khối vào ô: kéo để ngắm, choi: được xoay bằng phím */
let choi=null;
const khoiSong=(el,k,o={})=>{if(!el)return;if(!KH){el.innerHTML=matPhang(k);return}const w=o.w||el.clientWidth||280,h=o.h||el.clientHeight||230;KH.dat(matCua(k));KH.huong(.28,-.42);KH.gan(el,w,h);const c=KH.canvas;c.setAttribute('aria-label','Khối rubik. Kéo để xoay ngắm, bấm để chọc');c.style.cursor='grab';let g=null,di=0;
 c.onpointerdown=e=>{g=[e.clientX,e.clientY,KH.h.x,KH.h.y];di=0;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!g)return;di=Math.max(di,Math.hypot(e.clientX-g[0],e.clientY-g[1]));KH.huong(g[2]+(e.clientY-g[1])*.008,g[3]+(e.clientX-g[0])*.011)};c.onpointerup=()=>{if(g&&di<5)chocKhoi();g=null};c.onpointercancel=()=>g=null;c.ondblclick=()=>KH.huong(.28,-.42);choi=o.choi?{da:0}:null};
let lanChoc=0;const chocKhoi=()=>{if(Date.now()-lanChoc<2500)return;lanChoc=Date.now();const dl=chay&&chay.man==='de';if(dl){KH.nay('lac');return}noi('cham')};
addEventListener('keydown',e=>{if(!choi||!KH||!KH.canvas.isConnected||e.ctrlKey||e.altKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const m=e.key.toUpperCase();if(m.length!==1||!'RUFLDB'.includes(m))return;e.preventDefault();KH.xoay(m+(e.shiftKey?"'":''),150);if(!choi.da){choi.da=1;const x=$('#tra');if(x)x.hidden=false}});
/* Chọn câu chưa nói gần đây. S.noi nhớ 220 câu gần nhất, kể cả qua các ngày */
const chonLoi=(k,d={})=>{const T=THOAI[k],ds=T[2].map((c,i)=>[k+i,c]),noi=S.noi||(S.noi=[]);let c=ds.filter(([i])=>!noi.includes(i));if(!c.length){const cu=ds.map(([i])=>noi.lastIndexOf(i));c=[ds[cu.indexOf(Math.min(...cu))]]}const[i,t]=c[Math.floor(Math.random()*c.length)];noi.push(i);if(noi.length>220)noi.splice(0,noi.length-220);
 return t.replace(/\{(\w+)\}/g,(m,x)=>d[x]??'').replace(/^./,x=>x.toUpperCase())};
let veMat=0;
/* noi: rubik đổi nét mặt, nhúc nhích và nói một câu vào bong bóng đang có trên màn hình */
const noi=(k,d,o={})=>{const[mat,nay]=THOAI[k],t=chonLoi(k,d),e=$('.noi');if(e){e.textContent=t;e.classList.remove('moi');void e.offsetWidth;e.classList.add('moi')}if(KH&&$('#song')?.contains(KH.canvas)){KH.dat(matCua(mat));if(!itDong())KH.nay(nay);clearTimeout(veMat);if(o.ve!==0)veMat=setTimeout(()=>KH?.dat(matCua(o.ve||'chao')),o.lau||9000)}return t};
/* Chuyện để nhớ: số ngày liền, dạng còn nợ */
const ngayLien=()=>{const co=new Set(S.ses.filter(s=>s.done).map(s=>dauNgay(s.start)));let n=0,t=dauNgay(Date.now());if(!co.has(t))t=congNgay(t,-1);while(co.has(t)){n++;t=congNgay(t,-1)}return n};
const dangNo=()=>{const w=S.wrong.filter(w=>w.due<=Date.now()&&S.cfg.on[w.t]);for(const x of tron(w)){const c=layTheoId(x.id);if(c)return cachGiai(c).ten}return''};
const thuongTen=s=>/^(Tiếng|to |V-|To )/.test(s)?s:s[0].toLowerCase()+s.slice(1);
const loiChao=()=>{const cuoi=S.ses.at(-1),n=nhiemVu(),g=new Date().getHours(),vang=cuoi?Math.floor((dauNgay(Date.now())-dauNgay(cuoi.start))/NG+.1):0;
 if(S.cur)return['dodang'];if(vang>=3)return['vang',{n:vang}];if(!n.length)return['het'];if(n.length===1&&n[0].kind==='thu')return['thu'];if(g>=23||g<5)return['khuya'];
 const r=Math.random(),l=ngayLien(),d=dangNo();if(d&&r<.4)return['no',{dang:thuongTen(d)}];if(l>=3&&r<.65)return['chuoi',{n:l}];if(r<.82)return[g<11?'sang':g<14?'trua':g>=18?'toi':'nha'];return['nha']};
/* Khen gì sau khi nộp: ưu tiên chuyện có thật trong buổi */
const loiKetQua=(p,b,truoc)=>{const[d,t]=p.kq,tl=t?d/t:0,s=t-d,da=b.ans.slice(-t);if(p.thu){const m=S.cfg.moc.thu;return b.kyluc?['pb',{d}]:d>=m?['thudat',{d}]:['thuhut',{d,m,t:m-d}]}
 if(p.go2)return s?['go2']:['godu'];if(!t)return['s3',{d,s,n:t}];if(!s)return p.kq[3]?['s1',{d,s:p.kq[3],n:t}]:['s0',{n:t}];
 if(tl>=.5&&truoc?.tra&&Math.random()<.6)return['tra',{dang:thuongTen(truoc.tra)}];
 for(const k of new Set(da.map(a=>a.t))){const nay=da.filter(a=>a.t===k);if(nay.length<3)continue;const cu=S.ses.slice().reverse().find(x=>x.kind==='bai'&&x.ans.filter(a=>a.t===k).length>=3);if(!cu)continue;const a=cu.ans.filter(x=>x.t===k&&!x.ok).length,c=nay.filter(x=>!x.ok).length;if(a>=c+2)return['hon',{phan:TP[k][1],a,b:c||'0'}]}
 const cuu=da.filter(a=>a.dk==='sai sang đúng').length;if(cuu>=1&&tl>=.5&&Math.random()<.7)return['cuu',{n:cuu}];
 return[tl>=.8?'s1':tl>=.5?'s2':'s3',{d,s,n:t}]};
