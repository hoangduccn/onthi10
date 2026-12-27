/* ===== Dữ liệu chung ===== */
/* Phần lõi: dữ liệu, soạn bài, chấm, tự đánh giá, phần thưởng. Không đụng tới màn hình. */
const KEY='onthi10.v1',PB='4.0';
const SUB={toan:'Toán',anh:'Tiếng Anh',van:'Ngữ văn'};
const TP={can:['toan','Căn thức, rút gọn',1],he:['toan','Hệ phương trình',1],bpt:['toan','Phương trình, bất phương trình',1],thucte:['toan','Toán thực tế lập hệ',1],lg:['toan','Hệ thức lượng',1],tron:['toan','Đường tròn, tiếp tuyến',1],
pt2:['toan','Phương trình bậc hai, Viète',0],hamso:['toan','Hàm số y = ax²',0],gnt:['toan','Góc nội tiếp, tứ giác nội tiếp',0],khoi:['toan','Trụ, nón, cầu',0],tk:['toan','Thống kê, xác suất',0],
a_am:['anh','Phát âm, trọng âm',1],a_thi:['anh','Thì của động từ',1],a_cau:['anh','Điều kiện, câu ước, so sánh',1],a_vf:['anh','to V, V-ing, giới từ',1],a_tv:['anh','Từ vựng',1],a_gt:['anh','Giao tiếp, biển báo',1],a_viet:['anh','Tìm lỗi, viết lại câu',1],a_doc:['anh','Đọc hiểu, điền từ',1],a_hk2:['anh','Tường thuật, mệnh đề quan hệ',0],
v_tv:['van','Tiếng Việt',1],v_tt:['van','Biện pháp tu từ',1],v_viet:['van','Kĩ năng viết',1],v_doc:['van','Đọc hiểu',1]};
const BAC=['','căn bản','trung bình','khá','khó'];
const bam=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of s){const k=c.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
let KHO=[],DOC=[];
const themCau=(rows)=>rows.forEach(([t,lv,q,o,s])=>{if(!TP[t])return;const op=Array.isArray(o)?o:String(o).split('|');const id=t+'.'+bam(q+op[0]);if(!KHO.some(x=>x.id===id))KHO.push({id,t,lv,q,op,s})});
/* Câu cố định thuộc kiểu trả lời khác chọn đáp án: k = go (gõ chữ), tu (ghép từ), gh (nối cặp), ds (đúng sai) */
const themDang=rows=>rows.forEach(x=>{const id=x.t+'.'+bam(x.q+JSON.stringify(x.a||x.b));if(TP[x.t]&&!KHO.some(y=>y.id===id))KHO.push({...x,id})});
const themDoc=(rows,t)=>rows.forEach(d=>{if(!DOC.some(x=>x.id===d.id))DOC.push({id:d.id,t,lv:d.lv,ten:d.t,p:d.p,q:d.q.map(([q,o,s],i)=>({id:d.id+'.'+i,t,lv:d.lv,q,op:String(o).split('|'),s,ten:d.t,p:d.p}))})});
const dungKho=()=>{KHO=[];DOC=[];themCau(TOAN_TN);themCau(ANH);for(const x of CHUNGMINH)KHO.push({...x,xep:1});themCau(VAN);themDang(DANG_THEM);themDoc(ANH_DOC,'a_doc');themDoc(VAN_DOC,'v_doc');
 for(const u of S?.upd||[]){themCau(u.cau||[]);themDoc(u.docAnh||[],'a_doc');themDoc(u.docVan||[],'v_doc');(u.bo||[]).forEach(id=>{KHO=KHO.filter(x=>x.id!==id);DOC=DOC.filter(x=>x.id!==id)})}
 /* câu bố mẹ tạm ẩn hoặc đã sửa đáp án */for(const k in knNho)delete knNho[k];if(S?.an){KHO=KHO.filter(x=>!S.an[x.id]);DOC=DOC.filter(d=>!S.an[d.id]);for(const[id,d]of Object.entries(S.suaDa||{})){const x=KHO.find(y=>y.id===id)||DOC.flatMap(y=>y.q).find(y=>y.id===id);if(x?.op?.includes(d.dung))x.op=[d.dung,...x.op.filter(o=>o!==d.dung)]}}
 KHO.forEach((x,i)=>x.de=(x.t[0]==='v'?[3,5]:[3]).includes(bamSo(x.id)%7));if(S?.wrong)gomSai()};
const bamSo=s=>parseInt(s.split('.').pop().slice(-6),36)||0;
/* ===== Trạng thái, lưu trên máy ===== */
let S=null,luuDuoc=true;
const SO0={toan:12,phuAnh:10,anh:34,phuToan:4,van:14,vanAnh:10},SO3={toan:15,phuAnh:15,anh:45,phuToan:6,van:20,vanAnh:10};
/* Lịch gốc theo ngày, thứ Hai đứng đầu. Quỹ phút của từng phần trong buổi 40 phút */
const LICH0=['toan','anh','van','','anh','viet','thu'],PHUTPHAN={toan:30,phuAnh:10,anh:30,phuToan:10,van:20,vanAnh:10};
const TUY0={chu:1,dam:0,am:1,noi:1};
const moi=()=>dayDu({v:4,giay:[],gan:{toan:[],van:[]},an:{},suaDa:{},nghiSai:[],baoHoc:[],nghi:{},doi:{},kt:[],btl:[],sua:[],hsLop:0,tuy:{...TUY0},tocdo:{mo:[],cau:[]},noi:[],luat:0,tin:0,docno:[],chot:null,dotcu:[],gap:{},made:Date.now(),admin:null,ten:'',cfg:{so:{...SO0},show:40,max:70,khoa:0,khoaChua:15,lich:LICH0.slice(),quota:{toan:1,anh:2,van:1,viet:1,thu:1},on:Object.fromEntries(Object.entries(TP).map(([k,v])=>[k,!!v[2]])),reward:'GAN V100 MagLev',moc:{thu:16,lan:2,len:5,sua:8,hong:1,buoi:22,luc:70}},tp:Object.fromEntries(Object.keys(TP).map(k=>[k,{lv:2,h:[],last:0,ms:null}])),test:{},seen:{},wrong:[],ses:[],cur:null,ev:[],rec:{chuoi:0,thu:0},exp:0,upd:[],bat:0,trao:0});
/* Điền phần còn thiếu: tiến độ trên lớp suy từ các phần đang mở, chờ con xác nhận */
const dayDu=x=>{const h=hocMoi(x.cfg.on);x.hoc=x.hoc?{...h,...Object.fromEntries(Object.entries(x.hoc).filter(([k])=>KN[k]))}:h;return x};
const batDauMoi=t=>{const d=new Date(t),n=(d.getDay()+6)%7;return n===0?dauNgay(t):congNgay(dauTuan(t),7)};
/* Mở dữ liệu cũ: giữ nguyên tiến độ, chuyển sang cách học 45 phút */
/* Buổi bố mẹ làm thử ngày 25/12 lẫn vào dữ liệu của con: gỡ ra khi khôi phục từ bản cũ */
const THU25='bmy2dwakb',SAI25=['a_thi.1yxy5au203d','a_am.12yekwdwbv8','a_vf.hjvag7b6h3','a_cau.ynecgmcigy','a_gt.1bk0vw4x8od','a_cau.7glhzenrng','a_am.19428tg8qvs'];
const goThu=x=>{const cu=x.ses.filter(b=>b.id===THU25).concat(x.cur?.id===THU25?[x.cur]:[]),dau=cu.length||Object.values(x.tp).some(T=>(T.h||[]).some(y=>y.s===THU25));if(!dau)return x;
 x.ses=x.ses.filter(b=>b.id!==THU25);x.ses.forEach((b,i)=>b.no=i+1);if(x.cur?.id===THU25)x.cur=null;x.wrong=x.wrong.filter(w=>!SAI25.includes(w.id));for(const T of Object.values(x.tp))T.h=(T.h||[]).filter(y=>y.s!==THU25);const c=x.ses.filter(b=>b.kind!=='dauvao');if(!c.length)x.rec={chuoi:0,thu:0};return x};
/* Bản 2 tính cả 15 giây khóa vào tốc độ nên chấm nửa điểm oan: trả lại đủ điểm */
const traDiem=x=>{for(const b of x.ses){const d={};for(const a of b.ans||[])if(a.lau){if(a.ok&&!a.xem)d[a.t]=(d[a.t]||0)+1;delete a.lau}for(const t in d)for(const y of x.tp[t]?.h||[])if(d[t]&&y.s===b.id&&y.d===.5){y.d=1;d[t]--}}return x};
/* Mở dữ liệu cũ (bản 1, bản 2): giữ nguyên tiến độ */
const vaS=o=>{const m=moi(),cu=!(o.v>=2),cu2=!(o.v>=3),cu3=!(o.v>=4),c=o.cfg||{};let x={...m,...o,v:4,hoc:o.hoc,tuy:{...m.tuy,...o.tuy},tocdo:{...m.tocdo,...o.tocdo},gan:{...m.gan,...o.gan},cfg:{...m.cfg,...c,so:{...SO0,...c.so},quota:{...m.cfg.quota,...c.quota},on:{...m.cfg.on,...c.on},moc:{...m.cfg.moc,...c.moc}},tp:{...m.tp,...o.tp}};delete x.cfg.goal;dayDu(x);
 if(cu3)len4(x,o);
 if(cu){x.cfg.show=45;x.cfg.max=70;x.cfg.reward=c.reward||m.cfg.reward;if(o.cur){const b=o.cur;b.end=b.ans?.at(-1)?.at||b.start;b.vi='bỏ dở';delete b.e;delete b.xl;x.ses=[...x.ses,b];x.cur=null}
  if((o.ses||[]).length&&!(o.upd||[]).some(u=>u.id==='dieu-chinh-2026-12-24'))for(const[k,v]of[['he',2],['bpt',3],['tron',1]]){x.cfg.on[k]=true;if(!x.tp[k].tested)x.tp[k].lv=v}
  if((o.ses||[]).length)x.cu=1}
 for(const k of Object.keys(TP)){const T=x.tp[k];if(T.goc==null&&(T.tested||T.last||(cu&&x.cu&&['he','bpt','tron'].includes(k))))T.goc=T.tested||T.lv}
 if(cu2){x=traDiem(goThu(x));if(x.cur){const b=x.cur;b.end=b.ans?.at(-1)?.at||b.start;b.vi='bỏ dở';delete b.e;x.ses.push(b);x.cur=null}}
 if(!x.bat)x.bat=batDauMoi(Date.now());if(x.chot?.moc&&x.chot.moc.sua===undefined)x.chot.moc.sua=0;return x};
/* Lên bản 4.0: lịch theo ngày, buổi 40 phút, bỏ chờ cứng lúc luyện, sổ lỗi gom theo dạng. Số nào bố mẹ đã tự chỉnh thì giữ nguyên */
const len4=(x,o)=>{const c=x.cfg,so=o.cfg?.so||{};for(const k in SO0)if(so[k]===undefined||so[k]===SO3[k])c.so[k]=SO0[k];if(!(o.cfg?.show)||o.cfg.show===45)c.show=40;delete c.show1;c.khoa=0;c.khoaChua=15;const q=c.quota||{};if(q.toan===1&&q.anh===2&&q.van===1&&q.viet===1&&q.thu===1)c.lich=LICH0.slice();else{const d=[];for(const[k,n]of Object.entries(q))for(let i=0;i<n;i++)d.push(k);c.lich=[0,1,2,3,4,5,6].map(i=>d[i]||'')}
 x.wrong=(o.wrong||[]).filter(w=>w&&w.id);x.v4=Date.now()};
/* Lưu: trong phần mềm thì ghi ra file trên máy, mở bằng trình duyệt (lúc kiểm thử) thì ghi tạm vào bộ nhớ trình duyệt */
const MAY=globalThis.may||null;let lamThu=null;
const doc=()=>{try{const t=MAY?MAY.doc():localStorage.getItem(KEY);S=vaS(t?JSON.parse(t):moi())}catch(e){luuDuoc=false;S=S||vaS(moi())}dungKho()};
const luu=()=>{if(S.cur)S.cur.luc=Date.now();if(lamThu||!luuDuoc)return;try{const t=JSON.stringify(S);if(MAY)luuDuoc=MAY.ghi(t)!==false;else localStorage.setItem(KEY,t)}catch(e){luuDuoc=false}};
/* Bố mẹ làm thử: chép dữ liệu ra bản nháp, thoát là bỏ hết */
const batLamThu=()=>{lamThu=S;S=structuredClone(S);S.cur=null;dungKho()},thoiLamThu=()=>{if(!lamThu)return;S=lamThu;lamThu=null;dungKho()};
const suKien=(k,m)=>{S.ev.push({at:Date.now(),k,m});if(S.ev.length>800)S.ev.splice(0,S.ev.length-800)};
/* ===== Ngày giờ ===== */
const NG=864e5,p2=n=>String(n).padStart(2,'0');
const ngay=t=>{const d=new Date(t);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const vnNgay=t=>{const d=new Date(t);return p2(d.getDate())+'/'+p2(d.getMonth()+1)},gio=t=>{const d=new Date(t);return p2(d.getHours())+':'+p2(d.getMinutes())};
const dauTuan=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getTime()};
const dauNgay=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const congNgay=(t,n)=>{const d=new Date(dauNgay(t));d.setDate(d.getDate()+n);return d.getTime()};
const phut=ms=>Math.round(ms/6e4),doi=ms=>{const s=Math.round(ms/1000);return s<60?s+' giây':Math.floor(s/60)+' phút'+(s%60?' '+s%60+' giây':'')};
/* ===== Hiển thị ký hiệu ===== */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mk=s=>{s=String(s??'');let i=0;const go=end=>{let o='',u=0;while(i<s.length){const c=s[i],n=s[i+1];if(end&&end.includes(c))break;
 if(c==='«'){i++;const a=go('|');i++;const b=go('»');i++;o+=`<span class="ps"><i>${a}</i><i>${b}</i></span>`}
 else if(c==='√'&&n==='{'){i+=2;const a=go('}');i++;o+=`<span class="can"><svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-label="căn"><path d="M0 12.5L2.6 11L5.6 19.2L10 .5" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><i>${a}</i></span>`}
 else if((c==='^'||c==='_')&&n==='{'){i+=2;const a=go('}');i++;o+=c==='^'?`<sup>${a}</sup>`:`<sub>${a}</sub>`}
 else if(c==='⟦'){const j=s.indexOf('⟧',i),h=s.slice(i+1,j<0?s.length:j).split('⏎').map(r=>r.split('¦'));i=j<0?s.length:j+1;o+=`<table class="bs"><tbody>${h.map(r=>`<tr>${r.map((x,k)=>k?`<td>${mk(x)}</td>`:`<th>${mk(x)}</th>`).join('')}</tr>`).join('')}</tbody></table>`;if(s[i]==='\n')i++}
 else if(c==='~'){o+=u?'</u>':'<u>';u=!u;i++}
 else{o+=c==='\n'?'<br>':esc(c);i++}}return o+(u?'</u>':'')};return go('')};
const phang=s=>String(s??'').replace(/⟦([^⟧]*)⟧/g,(m,b)=>b.split('⏎').map(r=>r.split('¦').join(' | ')).join('\n')).replace(/«([^«»|]*)\|([^«»|]*)»/g,'($1)/($2)').replace(/\^\{2\}/g,'²').replace(/\^\{3\}/g,'³').replace(/[_^]\{([^}]*)\}/g,'$1').replace(/√\{([^{}]*)\}/g,'√($1)').replace(/~/g,'');
/* ===== Chọn câu ===== */
const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const chuanXep=x=>{let xao;do xao=tron(x.b.map((_,i)=>i));while(chamXep(x,xao));return{id:x.id,t:x.t,lv:x.lv,kind:'xep',q:x.q,b:x.b,can:x.can,xao,s:x.s,hinh:{k:x.hinh,p:{}}}};
const chamXep=(x,v)=>x.b.every((_,i)=>(x.can?x.can[i]:i?[i-1]:[]).every(j=>v.indexOf(j)<v.indexOf(i)));
/* Dựng một câu từ dữ liệu của kiểu trả lời mới */
const chuanMoi=(x,k)=>{const c={id:x.id,t:x.t,lv:x.lv,kind:k,q:x.q,s:x.s};
 if(k==='go')return{...c,a:[].concat(x.a),goi:x.goi||''};
 if(k==='tu'){const a=[].concat(x.a),w=(x.w||a[0].replace(/[.?!]$/,'').split(' ')).slice();let xao;do xao=tron(w);while(w.length>2&&a.some(z=>gonChu(z)===gonChu(xao.join(' '))));return{...c,a,tu:xao,dau:(a[0].match(/[.?!]$/)||[''])[0]}}
 if(k==='gh'){const b=tron(x.b).slice(0,x.n||4);return{...c,b,phai:tron(b.map((_,i)=>i)).map(i=>b[i][1])}}
 if(k==='ds')return{...c,b:tron(x.b).slice(0,x.n||4)}};
const chuanTN=x=>x.xep?chuanXep(x):x.k?chuanMoi(x,x.k):({id:x.id,t:x.t,lv:x.lv,kind:'tn',q:x.q,op:tron(x.op),dung:x.op[0],s:x.s,...(x.p?{p:x.p,ten:x.ten}:{})});
const sinh=g=>{const r=g.f();if(r.k)return chuanMoi({...r,id:g.id,t:g.t,lv:g.lv},r.k);if(r.op)return{id:g.id,t:g.t,lv:g.lv,kind:'tn',q:r.q,op:tron(r.op),dung:r.op[0],s:r.s};return{id:g.id,t:g.t,lv:g.lv,kind:'so',q:r.q,a:r.a,lb:r.lb,tol:r.tol,u:r.u,s:r.s,...(HINH[g.id]?{hinh:{k:g.id,p:r.p}}:{})}};
const layTheoId=id=>{const g=G.find(x=>x.id===id);if(g)return sinh(g);const x=KHO.find(x=>x.id===id)||DOC.flatMap(d=>d.q).find(x=>x.id===id);return x?chuanTN(x):null};
/* Dạng tự đổi câu: nhớ những bản đã giao để lần sau ra bản khác */
const maBan=x=>bam(x.q+'|'+(x.kind==='tn'?x.dung:x.kind==='tu'?x.a[0]:x.b?x.b.map(b=>b[0]).sort().join():'')).slice(-7);
const sinhMoi=g=>{const cu=S.gap[g.id]||[];for(let i=0;i<14;i++){const q=sinh(g);if(!cu.includes(maBan(q)))return q}return null};
/* chọn 1 câu của chuyên đề t gần bậc lv nhất, ưu tiên câu chưa gặp */
const chonCau=(t,lv,o={})=>{const tranh=new Set(o.tranh||[]);const toan=TP[t][0]==='toan';
 const la=x=>(x.xep||x.k)&&o.khongXep;const mo=x=>o.tatca||(o.kn?knOf(x)===o.kn:giao(knOf(x))),an=g=>!S.an?.[g.id];let ds=KHO.filter(x=>x.t===t&&!la(x)&&(toan||!!x.de===!!o.thu)&&mo(x));if(!ds.length)ds=KHO.filter(x=>x.t===t&&!la(x)&&mo(x));
 ds=ds.concat(G.filter(g=>g.t===t&&!la(g)&&an(g)&&mo(g)));
 let c=ds.filter(x=>!tranh.has(x.id));if(!c.length&&o.chat)c=KHO.filter(x=>x.t===t&&!x.xep&&!x.k&&!tranh.has(x.id)&&mo(x));if(!c.length&&!o.chat&&!o.het)c=ds;if(!c.length)return null;
 const it=o.it||{},mark=x=>(it[knOf(x)]||0)*1.1+Math.abs(x.lv-lv)*1.6+(x.lv>lv?.1:0)+(x.f?Math.min(5,(S.seen[x.id]||0)*.16):(S.seen[x.id]||0)*6)+Math.random()*.6;
 const ds1=c.map(x=>[mark(x),x]).sort((p,q)=>p[0]-q[0]);let lui=null;for(const[m,x]of ds1){if(lui&&m>lui[0])break;if(!x.f)return chuanTN(x);const q=sinhMoi(x);if(q)return q;if(!lui||m+6<lui[0])lui=[m+6,x]}return lui[1].f?sinh(lui[1]):chuanTN(lui[1])};
/* bài đọc điền chỗ trống và bài đọc trả lời câu hỏi là hai kĩ năng khác nhau */
const loaiDoc=d=>/^Chỗ trống/.test(d.q[0].q)?'điền':'hỏi';
const knDoc=d=>knOf({id:d.q[0].id,t:d.t,ten:d.ten});
const chonDoc=(t,lv,tranh=[],loai)=>{let c=DOC.filter(d=>d.t===t&&!tranh.includes(d.id)&&giao(knDoc(d)));if(loai&&c.some(d=>loaiDoc(d)===loai))c=c.filter(d=>loaiDoc(d)===loai);if(!c.length)return null;return c.map(d=>[Math.abs(d.lv-lv)*1.2+(S.seen[d.q[0].id]||0)*8+Math.random()*.5,d]).sort((a,b)=>a[0]-b[0])[0][1]};
/* ===== Chấm ===== */
/* u: đơn vị của đề. Chỉ nhận số trần, hoặc số kèm đúng đơn vị đó */
const dvGon=u=>String(u||'').toLowerCase().replace(/\s+/g,'').replace('²','2').replace('³','3').replace('độ','°');
const docSo=(s,u)=>{s=String(s).trim().replace(/−|–/g,'-').replace(/\s+/g,'');const dv=dvGon(s.replace(/^[+-]?[\d.,]+(\/[+-]?[\d.,]+)?/,''));if(dv){if(dv!==dvGon(u))return null;s=s.match(/^[+-]?[\d.,]+(\/[+-]?[\d.,]+)?/)?.[0]||''}s=s.replace(',','.');const m=s.match(/^([+-]?\d+(?:\.\d+)?)(?:\/([+-]?\d+(?:\.\d+)?))?$/);if(!m)return null;const v=+m[1]/(m[2]?+m[2]:1);return Number.isFinite(v)?{v,le:(s.split('.')[1]||'').length,ps:!!m[2]}:null};
/* Có con số nhưng ghi sai đơn vị thì vẫn là có làm. Chữ vô nghĩa, ô thiếu, mẫu số 0 thì coi như bỏ trống */
const voNghia=(q,v)=>/^(ds|gh)$/.test(q.kind)&&Array.isArray(v)?v.some(z=>z==null):q.kind==='tu'&&Array.isArray(v)?v.length<q.tu.length:q.kind==='go'&&v!=null&&v!=='(chịu)'&&v!=='(chưa học)'?!/\p{L}|\d/u.test(v):q.kind==='so'&&Array.isArray(v)&&v.some(z=>!docSo(z,q.u)&&!docSo((String(z).trim().replace(/−|–/g,'-').replace(/\s+/g,'').match(/^[+-]?[\d.,]+(\/[+-]?[\d.,]+)?/)||[''])[0]));
const coTL=x=>x.v!==null&&x.v!=='(chịu)'&&x.v!=='(chưa học)'&&!voNghia(x,x.v);
/* So chữ con gõ: bỏ qua hoa thường, dấu cách thừa, dấu câu cuối, kiểu dấu nháy, viết tắt thường gặp */
const gonChu=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[‘’`´]/g,"'").replace(/[“”]/g,'"').replace(/\bcan't\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
const cham=(q,v)=>{if(q.kind==='tn')return v===q.dung;if(q.kind==='xep')return chamXep(q,v);if(q.kind==='go')return q.a.some(a=>gonChu(a)===gonChu(v));if(q.kind==='tu')return q.a.some(a=>gonChu(a)===gonChu(v.map(i=>q.tu[i]).join(' ')));if(q.kind==='ds')return q.b.every((b,i)=>v[i]===!!b[1]);if(q.kind==='gh')return q.b.every((b,i)=>q.phai[v[i]]===b[1]);return q.a.every((a,i)=>{const x=docSo(v[i],q.u);if(!x)return false;const d=Math.abs(x.v-a);if(d<=(q.tol||1e-6))return true;const tron4=Math.abs(a*1000-Math.round(a*1000))>1e-6;return tron4&&!x.ps&&x.le>=2&&d<=.5*10**-x.le+1e-9})};
const abc=i=>'abcdef'[i]+') ';
const dapAn=q=>q.kind==='tn'?q.dung:q.kind==='go'||q.kind==='tu'?q.a[0]:q.kind==='ds'?q.b.map((b,i)=>abc(i)+(b[1]?'Đúng':'Sai')).join('\n'):q.kind==='gh'?q.b.map(b=>b[0]+' → '+b[1]).join('\n'):q.kind==='xep'?q.b.map((b,i)=>`(${i+1}) ${b}`).join('\n'):q.a.map((a,i)=>{let t=F(a);if(Math.abs(a*1000-Math.round(a*1000))>1e-6)for(let m=2;m<=2000;m++)if(Math.abs(a*m-Math.round(a*m))<1e-9){t=fr(Math.round(a*m),m);break}return(q.lb?q.lb[i]+' ':'')+t}).join(';  ')+(q.u?' '+q.u:'');
const nguongDoan=q=>/^(xep|ds|gh|tu)$/.test(q.kind)?6000:q.kind==='go'?2500+q.q.length*12:q.kind==='so'?2500+q.q.length*12:Math.min(9000,1300+(q.q.length+q.op.join('').length)*11);
/* ===== Tự đánh giá, lên xuống bậc ===== */
const trungVi=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[a.length>>1]:0};
/* thời gian nghĩ thật: tới lần chọn cuối, không tính lúc chờ nút Câu tiếp mở */
const nghi1=r=>r.chon??(r.ms>=15000?r.ms-15000:r.ms);
const tocDo=sub=>{const a=[];for(let i=S.ses.length-1;i>=0&&a.length<60;i--)for(const r of S.ses[i].ans)if(r.ok&&!r.doan&&!r.xep&&TP[r.t][0]===sub&&!r.doc)a.push(nghi1(r));return a.length>=12?Math.max(trungVi(a)*3,sub==='toan'?18e4:6e4):Infinity};
const ghiDiem=(r,sid)=>{const T=S.tp[r.t];T.last=Date.now();let d=r.ok?1:0;if(r.ok&&(r.xem||nghi1(r)>r.cham))d=.5;if(r.ok?r.lv>=T.lv:r.lv<=T.lv)T.h.push({d,s:sid,lv:r.lv,id:r.id,at:Date.now(),...(r.ok&&r.nhanh?{nh:1}:{})});if(T.h.length>30)T.h.splice(0,T.h.length-30)};
/* Dưới 50% thì chưa hạ bậc ngay: buổi sau giao 3 câu kiểm lại đúng bậc đó, vẫn yếu mới hạ */
const xetBac=()=>{const ra=[];for(const[k,T]of Object.entries(S.tp)){if(T.kiem){const m=T.h.filter(y=>(y.at||0)>T.kiem);if(m.length<3)continue;const d=m.reduce((a,x)=>a+x.d,0);if(d/m.length<.5){if(T.lv>1){ra.push({t:k,tu:T.lv,den:T.lv-1,vi:`yếu ở buổi trước, kiểm lại đúng ${m.filter(x=>x.d>0).length}/${m.length} câu`});T.lv--;T.h=[]}T.ms=null;T.tom=1}else{T.h=m;ra.push({t:k,tu:T.lv,den:T.lv,vi:`kiểm lại đúng ${m.filter(x=>x.d>0).length}/${m.length} câu nên giữ nguyên bậc`})}delete T.kiem;continue}
 const w=T.h.slice(-10),n=w.length;if(n<6)continue;const s=w.reduce((a,x)=>a+x.d,0),bu=new Set(w.map(x=>x.s)).size,dg=w.filter(x=>x.d>0).length,nua=w.filter(x=>x.d===.5).length,vi=`đúng ${dg}/${n} câu qua ${bu} buổi${nua?`, trong đó ${nua} câu làm chậm hoặc có mở lý thuyết`:''}`;
 if(n>=10&&s/n>=.8&&bu>=2){if(T.lv<4){ra.push({t:k,tu:T.lv,den:T.lv+1,vi});T.lv++;T.dinh=Math.max(T.dinh||0,T.lv);T.h=[]}else if(!T.ms){T.ms={st:0,due:congNgay(Date.now(),3)};ra.push({t:k,tu:4,den:4,vi:'vững ở bậc khó ('+vi+'), chuyển sang ôn thưa'})}}
 else if(s/n<.5){T.tom=1;if(T.lv>1)T.kiem=Date.now();else T.ms=null}}return ra};
const HEN=[3,7,21];
/* Sổ lỗi gom theo dạng: các câu cùng một cách làm là một mục, ôn lại bằng câu khác. k = phần|tên dạng */
const tenDang=q=>q.p?q.ten:cachGiai(q).ten,khoaSai=q=>q.t+'|'+tenDang(q);
const gomSai=()=>{if(S.wrong.every(w=>w.k))return;const o={};for(const w of S.wrong){let k=w.k,ten=w.ten;if(!k){const c=layTheoId(w.id);if(!c)continue;ten=tenDang(c);k=w.t+'|'+ten}const y=o[k];if(!y)o[k]={...w,k,ten,ids:w.ids||[w.id]};else{y.n+=w.n;y.st=Math.min(y.st,w.st);y.due=Math.min(y.due,w.due);y.ids=[...new Set([...y.ids,...(w.ids||[w.id])])].slice(-12)}}S.wrong=Object.values(o)};
/* moiSai: sai lần đầu thì mở mục mới. Mục chỉ khép lại khi tự làm đúng ở ba lần hẹn 3, 7 và 21 ngày, mỗi lần một câu khác */
const soSai=(q,ok,moiSai)=>{if(q.p)return;const k=khoaSai(q),i=S.wrong.findIndex(w=>w.k===k);if(i<0){if(!ok&&moiSai)S.wrong.push({k,ten:tenDang(q),id:q.id,ids:[q.id],t:q.t,lv:q.lv,st:0,due:congNgay(Date.now(),HEN[0]),n:1,at:Date.now()});return}const w=S.wrong[i];if(ok){if(w.due>Date.now())return;w.st++;if(w.st===2)(S.sua??=[]).push({k:w.k,ten:w.ten,at:Date.now()});if(w.st>=HEN.length)S.wrong.splice(i,1);else w.due=congNgay(Date.now(),HEN[w.st])}else{w.st=0;w.n++;w.id=q.id;w.ids=[...new Set([...(w.ids||[]),q.id])].slice(-12);w.due=congNgay(Date.now(),HEN[0])}};
/* Câu để ôn một mục trong sổ lỗi: cùng dạng, khác đề. Hết câu khác thì mới dùng lại câu cũ */
const cauOn=(w,tranh=[])=>{const g=G.find(y=>y.id===w.id);if(g&&!S.an?.[g.id]){const q=sinhMoi(g)||sinh(g);if(!tranh.includes(q.id))return q}const c=KHO.filter(y=>y.t===w.t&&!y.xep&&!y.k&&!tranh.includes(y.id)&&khoaSai({...y,dung:y.op?.[0]})===w.k).sort((p,q)=>((w.ids||[]).includes(p.id)-(w.ids||[]).includes(q.id))||(S.seen[p.id]||0)-(S.seen[q.id]||0)||Math.abs(p.lv-w.lv)-Math.abs(q.lv-w.lv))[0];if(c)return chuanTN(c);const g2=G.filter(y=>y.t===w.t&&!tranh.includes(y.id)&&khoaSai({id:y.id,t:y.t,q:'',s:'',cg:y.cg})===w.k)[0];return g2?sinh(g2):tranh.includes(w.id)?null:layTheoId(w.id)};
const hongOn=(t,b)=>{const T=S.tp[t];T.ms=null;T.h=[];b.chg.push({t,tu:4,den:4,vi:'ôn lại bị sai, đưa trở lại lịch học'})};
/* ===== Kế hoạch tuần ===== */
const TENB={dauvao:'Kiểm tra đầu vào',bai:'Bài hôm nay',viet:'Viết ra giấy',thu:'Thử thách cuối tuần',thithu:'Thi thử',ngan:'Buổi ngắn 15 phút',on:'Ôn lỗi cũ'};
const xongTuan=(t=Date.now())=>S.ses.filter(s=>s.done&&!s.them&&!s.huy&&nhanB(s)&&dauTuan(s.start)===dauTuan(t));
const khoa=s=>s.kind==='viet'?'viet':s.kind==='thu'?'thu':s.sub;
/* Việc của một ngày: theo lịch gốc, trừ ngày nghỉ và buổi đã dời */
const viecNgay=t=>{const d=ngay(t);if(S.nghi?.[d])return'';if(S.doi&&d in S.doi)return S.doi[d];return(S.cfg.lich||LICH0)[(new Date(t).getDay()+6)%7]||''};
const viecTuan=(t=Date.now())=>{const o={};for(let i=0;i<7;i++){const k=viecNgay(congNgay(dauTuan(t),i));if(k)o[k]=(o[k]||0)+1}return o};
const taoViec=k=>k==='viet'?{kind:'viet',sub:'van'}:k==='thu'?{kind:'thu',sub:'tong'}:S.test[k]?{kind:'bai',sub:k}:{kind:'dauvao',sub:k};
/* Việc còn lại trong tuần. Đứng đầu là việc của hôm nay; buổi lỡ hôm trước vẫn làm được nhưng không bắt làm gộp */
const nhiemVu=(t=Date.now())=>{const x=xongTuan(t),dem=k=>x.filter(s=>khoa(s)===k).length,can=viecTuan(t),con={};for(const k in can){const c=can[k]-dem(k);if(c>0)con[k]=c}
 const hn=viecNgay(t),xongNay=x.some(s=>dauNgay(s.start)===dauNgay(t)||s.end&&dauNgay(s.end)===dauNgay(t)),ra=[],them=(k,o)=>{if(!con[k])return;if(k==='viet'&&!S.test.van)return;if(k==='thu'&&!(S.test.toan&&S.test.anh&&S.test.van))return;con[k]--;ra.push({...taoViec(k),...o})};
 if(hn)them(hn,{nay:1});
 for(let i=0;i<7;i++){const d=congNgay(dauTuan(t),i),k=viecNgay(d);if(k&&con[k]&&d<dauNgay(t))them(k,{lo:d})}
 for(let i=0;i<7;i++){const d=congNgay(dauTuan(t),i),k=viecNgay(d);if(k&&con[k]&&d>dauNgay(t)&&k!=='thu')them(k,{sau:d})}
 for(const s of['toan','anh','van'])if(!S.test[s]&&!ra.some(m=>m.sub===s))ra.push({kind:'dauvao',sub:s});
 ra.xongNay=xongNay;ra.nghi=!hn;return ra};
/* giữ số buổi mỗi loại theo lịch để các chỗ cũ dùng chung */
const dongBoLich=()=>{const q={toan:0,anh:0,van:0,viet:0,thu:0};for(const k of S.cfg.lich)if(k)q[k]++;S.cfg.quota=q};
const tongTuan=(t=Date.now())=>Object.values(viecTuan(t)).reduce((a,b)=>a+b,0);
const moC=s=>Object.keys(TP).filter(k=>TP[k][0]===s&&S.cfg.on[k]);
/* ===== Soạn buổi học: mỗi buổi gồm nhiều phần, mỗi phần đề là một lượt làm rồi nộp ===== */
/* Số câu mỗi phần: mặc định theo cài đặt; đủ dữ liệu thì tính theo tốc độ thật của con để buổi vừa khoảng 40 phút */
const MONPHAN={toan:'toan',phuToan:'toan',anh:'anh',phuAnh:'anh',vanAnh:'anh',van:'van'};
const giayCau=sub=>{const a=[];for(let i=S.ses.length-1;i>=0&&a.length<80;i--)if(S.ses[i].pb>=4)for(const x of S.ses[i].ans)if(TP[x.t][0]===sub&&!PHU.test(x.m)&&!x.trong&&x.ms>0)a.push([x.ms,x.chua||0]);if(a.length<30)return null;return(trungVi(a.map(x=>x[0]))+a.reduce((s,x)=>s+x[1],0)/a.length)/1000};
const soCau=k=>{const goc=S.cfg.so[k],g=giayCau(MONPHAN[k]);if(!g)return Math.max(1,goc);const n=PHUTPHAN[k]*(S.cfg.show/40)*60/g;return Math.max(1,Math.round(Math.min(goc*1.4,Math.max(goc*.65,n))))};
const phutBuoi=()=>S.cur?.kind==='ngan'?15:S.cfg.show;
const cauMoi=(q,mode)=>({...q,mode,v:null,vt:-1,khoa:S.cfg.khoa*1000,ms:0,doi:[]});
const luot=ds=>({ds,i:0});
/* vi: lý do giao câu, hiện ngắn gọn cho con */
const soanDe=(sub,n,o={})=>{const now=Date.now(),ds=[],it={},da=new Set(o.tranh||[]);const them=(q,m,vi)=>{if(q&&!da.has(q.id)){da.add(q.id);const c=cauMoi(q,m);if(vi)c.vi=vi;ds.push(c);const k=knOf(q);it[k]=(it[k]||0)+1;return 1}return 0};
 /* tối đa hai điểm yếu tới hẹn trong một buổi, mỗi điểm một tới hai câu khác đề cũ */
 let k=Math.max(1,Math.min(o.on??4,Math.floor(n*.2)));const no=S.wrong.filter(w=>TP[w.t][0]===sub&&w.due<=now&&S.cfg.on[w.t]).sort((a,b)=>b.n-a.n||a.due-b.due),lay=no.slice(0,2);for(const v of[0,1])for(const w of lay){if(k<=0)break;const q=cauOn(w,[...da]);if(q&&giao(knOf(q)))k-=them(q,'câu từng sai',`Dạng này ông từng vướng ${w.n} lần, hôm nay tới hẹn gặp lại`)}
 if(n>=10){let c=0;for(const t of moC(sub)){const m=S.tp[t].ms;if(!m||m.due>now||/_doc$/.test(t)||c>=2)continue;c++;for(let i=0;i<2;i++)them(chonCau(t,4,{tranh:[...da]}),'ôn lại','Phần đã vững, lâu lâu hỏi lại cho khỏi quên')}}
 /* phần vừa làm yếu: ba câu đúng bậc để xem có thật yếu không rồi mới hạ */
 for(const t of moC(sub))if(S.tp[t].kiem&&!/_doc$/.test(t))for(let i=0;i<3&&ds.length<n;i++)them(chonCau(t,S.tp[t].lv,{tranh:[...da],khongXep:1,het:1}),'bài chính','Lần trước phần này hơi trượt, thử lại xem sao');
 /* bài kiểm tra ở trường trong 10 ngày tới */
 const kt=(S.kt||[]).filter(x=>x.sub===sub&&new Date(x.ngay+'T23:59')>=now&&new Date(x.ngay)-now<10*NG),uu=new Set(kt.flatMap(x=>x.kn||[])),uuT=new Set([...uu].map(k=>KN[k]?.[0]));
 for(const q of uu)if(ds.length<n*.6&&giao(q))for(let i=0;i<2;i++)them(chonCau(KN[q][0],S.tp[KN[q][0]].lv,{tranh:[...da],kn:q,khongXep:1,het:1}),'bài chính',`Sắp kiểm tra ở trường ngày ${vnNgay(new Date(kt[0].ngay))}`);
 const dt=sub==='anh'?'a_doc':sub==='van'?'v_doc':null,bai=[];if(dt&&S.cfg.on[dt])for(let i=0,c=o.doc??(n>=24?2:n>=12&&sub==='van'?2:n>=20?1:0);i<c;i++){const j=S.docno.findIndex(y=>y.t===dt&&y.due<=now),no=j<0?null:S.docno.splice(j,1)[0],d=chonDoc(dt,no?no.lv:S.tp[dt].lv,bai.map(x=>x.id).concat(no?no.id:[]),no?.loai||(i?(loaiDoc(bai[0])==='điền'?'hỏi':'điền'):undefined));if(d){d.vi=no?'Bài đọc trước còn sai nhiều, đổi bài khác cùng kiểu':'';bai.push(d)}}
 const con=n-ds.length-bai.reduce((s,d)=>s+d.q.length,0);
 const c=moC(sub).filter(t=>t!==dt).map(t=>{const T=S.tp[t],ngh=T.last?Math.min(10,(now-T.last)/NG):6,moiHoc=KN_T[t].some(k=>S.hoc[k].m==='dang');return[(4-T.lv)*.9+ngh*.25+(T.h.length>0&&T.h.length<8?1.2:0)-(T.ms?4:0)+(uuT.has(t)?3:0)+(moiHoc?1.6:0)+Math.random()*.7,t]}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 const ts=c.slice(0,sub==='toan'?(n>=11?3:2):sub==='anh'?(n>=30?7:n>=20?5:4):3);const du=c.slice(ts.length),lydo=t=>KN_T[t].some(k=>S.hoc[k].m==='dang')?'Bài lớp đang học':S.tp[t].lv<=1?'Phần này đang yếu, xây lại từ gốc':'';for(let i=0,n0=0;n0<con&&ts.length;){const t=ts[i%ts.length],lv=Math.min(4,S.tp[t].lv+(Math.random()<.2?1:0));let q=chonCau(t,lv,{tranh:[...da],it,het:1,khongXep:ds.filter(x=>!/^(tn|so)$/.test(x.kind)).length>=Math.max(2,Math.round(n*.25))});if(q&&q.kind==='so'&&Math.random()<.2)q=raTN(q)||q;if(them(q,'bài chính',lydo(t))){n0++;i++}else{/* phần này hết câu: nhường chỗ cho phần khác đang mở */const j=ts.indexOf(t);du.length?ts.splice(j,1,du.shift()):ts.splice(j,1);if(ts.length)i%=ts.length}}
 let ra=tron(ds);if(o.met){const k=Math.ceil(ra.length/3);ra.sort((a,b)=>a.lv-b.lv);ra=[...ra.slice(0,k),...tron(ra.slice(k))]}for(const d of bai)ra.push(...cauDoc(d,'đọc hiểu').map(x=>d.vi?{...x,vi:d.vi}:x));return ra};
/* Các câu của một bài đọc. Bài chèn câu dùng chung bốn đáp án thì giữ đúng một thứ tự A–D cho cả bài */
const cauDoc=(d,mode,n=d.q.length)=>{const chung=/^Chèn câu/.test(d.ten)&&new Set(d.q.map(q=>[...q.op].sort().join('|'))).size===1?tron(d.q[0].op):null;return d.q.slice(0,n).map((q,i)=>{const x=chuanTN(q);if(chung)x.op=chung.slice();return{...cauMoi(x,mode),doc:1,so:`${i+1}/${n}`}})};
/* Số câu nhiều nhất một buổi giao được với các phần đang mở */
const toiDa=sub=>{const cu=S;S=structuredClone(S);S.wrong=[];try{return soanDe(sub,400).length}finally{S=cu}};
const taoBuoi=(kind,sub,them,o={})=>{const b={id:'b'+Date.now().toString(36),no:S.ses.length+1,kind,sub,them:!!them,start:Date.now(),end:0,act:0,away:[],idle:[],nghi:0,ans:[],bo:[],chg:[],done:false,pb:4};const P=[];
 const de=(sub,k,ten)=>P.push({k:'de',sub,ten,pha:'lam',L:null,n:k});
 if(kind==='dauvao'){const ts=tron(moC(sub).filter(t=>!/_doc$/.test(t)));P.push({k:'do',sub,pha:'lam',r:0,ts:ts.map(t=>({t,r:[]})),L:null})}
 else if(kind==='thu'){/* không lặp câu: phần này hết câu thì chuyển sang phần khác đang mở */
  const xep=(s,lvs)=>{const ts=tron(moC(s).filter(t=>!/_doc$/.test(t))),da=[];return lvs.map((lv,i)=>{let q=null;for(let j=0;j<ts.length&&!q;j++)q=chonCau(ts[(i+j)%ts.length],lv,{thu:1,tranh:da,khongXep:1,chat:1});q??=chonCau(ts[i%ts.length],lv,{thu:1,tranh:[],khongXep:1})||chonCau(ts[i%ts.length],lv,{thu:1,tranh:da,khongXep:1,tatca:1});da.push(q.id);return cauMoi(q,'thử thách')})};
  P.push({k:'de',sub:'tong',ten:'Thử thách',thu:1,phut:25,pha:'lam',L:luot([...xep('toan',[2,2,2,3,3,3,4,4]),...xep('anh',[2,2,2,3,3,3,4,4]),...xep('van',[2,2,3,4])])},{k:'nghi'},{k:'tay',loai:'toan',de:giayToan(),toi:5,phutDu:15})}
 else if(kind==='thithu'){b.loai=o.loai||sub;const hoc=/hoc$/.test(b.loai);
  if(sub==='anh'){const L=luot(deThiAnh({hoc}));P.push({k:'de',sub,ten:hoc?'Thi thử Tiếng Anh, phần đã học':'Thi thử Tiếng Anh',thi:1,phut:hoc?Math.max(20,Math.round(L.ds.length*1.5)):60,pha:'lam',L})}
  else if(b.loai==='toan-tn'||b.loai==='toan-tn-hoc'){const L=luot(deToanTN({hoc}));P.push({k:'de',sub,ten:'Toán trắc nghiệm kiểu các tỉnh',thi:2,phut:hoc?Math.round(L.ds.length*2.6):90,pha:'lam',L})}
  else{const de=sub==='toan'?(b.loai==='toan-cu'?deCu():deToan({hoc})):deVan();P.push({k:'tay',loai:'thi-'+sub,de,toi:Math.min(45,Math.round(de.phut*.4)),gio:o.tuLuyen?0:de.phut})}}
 else if(kind==='viet')P.push({k:'tay',loai:'bai',de:baiViet(),toi:15,phutDu:40});
 else if(kind==='ngan'){/* ngày mệt: một lỗi cũ, một bài vừa sức, hai câu tự kiểm */P.push({k:'de',sub,ten:'Buổi ngắn',pha:'lam',L:luot(soanDe(sub,sub==='toan'?6:9,{doc:0,met:1,on:1}))})}
 else if(kind==='on')P.push({k:'de',sub,ten:'Ôn lỗi cũ',pha:'lam',L:luot(o.ds)});
 else if(sub==='toan'){de('toan','toan','Toán');P.push({k:'nghi'});de('anh','phuAnh','Tiếng Anh ngắn')}
 else if(sub==='anh'){de('anh','anh','Tiếng Anh');P.push({k:'nghi'});de('toan','phuToan','Toán ngắn')}
 else{de('van','van','Ngữ văn');P.push({k:'nghi'},{k:'tay',loai:'doan',de:doanNgan(),toi:4,phutDu:10});de('anh','vanAnh','Tiếng Anh ngắn')}
 b.e={phan:P,pi:0};return b};
/* ----- Bài làm ra giấy: mỗi bài mang theo đề, lời giải và thang điểm để bố mẹ chấm ----- */
const nhoGan=(k,ds)=>{const g=S.gan[k];g.push(...ds);if(g.length>90)g.splice(0,g.length-90)};
/* đề Toán: đủ năm (đúng cấu trúc Hà Nội) hoặc chỉ phần đã học, lúc đó báo rõ phạm vi và điểm tối đa */
const deToan=(o={})=>{const D=raDeToan({gan:S.gan.toan,...(o.hoc?{pham:(t,y)=>S.cfg.on[t]&&(!y?.ma||giao(knY(y.ma,y)))}:{})});nhoGan('toan',D.dung);const phan=Object.keys(TP).filter(t=>TP[t][0]==='toan'&&!S.cfg.on[t]).map(t=>TP[t][1][0].toLowerCase()+TP[t][1].slice(1));
 return{id:'de'+Date.now().toString(36),t:o.hoc?'Đề Toán theo phần đã học':'Đề Toán vào 10, cấu trúc Hà Nội',q:vietDeToan(D),s:vietGiaiToan(D),barem:baremToan(D),diem:D.diem,phut:D.phut,hinh:D.cau.flatMap(c=>c.ph.filter(p=>p.hinh).map(p=>p.hinh)),
  pham:o.hoc?`Chỉ gồm phần đã học. Không có: ${phan.join('; ')||'không thiếu phần nào'}. Điểm tối đa ${F(D.diem)}.`:phan.length?`Đề đủ năm học, có cả phần lớp chưa học: ${phan.join('; ')}. Ý thuộc phần đó sai không ảnh hưởng gì.`:'Đề đủ năm học.',kn:D.cau.flatMap(c=>c.ph.flatMap(p=>p.y.map(y=>[y.y,knY(p.mau,y)])))}};
const deCu=()=>{const k=S.giay.filter(g=>g.cu).length,d=DETHI_TOAN[k%DETHI_TOAN.length];return{id:d.id,t:d.t+' (học kỳ I)',q:d.q,s:d.s,barem:tachBarem(d.q),diem:10,phut:d.phut,cu:1,pham:'Chỉ gồm kiến thức học kỳ I.'}};
/* đề viết sẵn chỉ ghi điểm từng bài: lấy điểm trong ngoặc làm thang */
const tachBarem=q=>[...q.matchAll(/(?:^|\n)(Bài|Câu) (\d+) \((\d+(?:,\d+)?) điểm\)/g)].map(m=>({y:m[2],d:+m[3].replace(',','.'),nd:m[1]+' '+m[2]}));
const deVan=()=>{const D=raDeVan({gan:S.gan.van});nhoGan('van',D.dung);return{id:'dv'+Date.now().toString(36),t:'Đề Văn vào 10, cấu trúc Hà Nội',q:D.de,s:D.giai,barem:baremVan(D),diem:10,phut:120,pham:'Đọc hiểu 4 điểm, viết 6 điểm.'}};
/* một ý tự luận cuối thử thách: rút gọn, lập hệ, hình phẳng hoặc hình khối, chỉ lấy phần đã học */
const giayToan=()=>{const cho=[['bt',1.5],['tt1',1],['tt2',1],['hp',3],['kg',1]].map(([k,d])=>[k,d,DT_[k].filter(m=>m.f().y.every(y=>S.cfg.on[y.t]&&giao(knY(k+'.'+m.id,y))))]).filter(x=>x[2].length);const gan=S.gan.toan,[k,d,ds]=pick(cho.length?cho:[['tt1',1,DT_.tt1]]),m=tron(ds).sort((a,b)=>gan.lastIndexOf(k+'.'+a.id)-gan.lastIndexOf(k+'.'+b.id))[0],z=m.f();nhoGan('toan',[k+'.'+m.id]);
 const y=z.y.map((x,i)=>({...x,y:z.y.length>1?'abc'[i]:'1',d:x.b.reduce((s,b)=>s+b[0],0)}));
 return{id:'tg'+Date.now().toString(36),t:{bt:'Rút gọn biểu thức',tt1:'Giải bài toán bằng cách lập phương trình, hệ phương trình',tt2:'Giải bài toán bằng cách lập hệ phương trình',hp:'Hình học phẳng',kg:'Hình khối trong thực tế'}[k],q:(z.mo?z.mo+'\n':'')+y.map(x=>`${y.length>1?x.y+') ':''}${x.q} (${diemChu(x.d)})`).join('\n'),s:y.map(x=>`${y.length>1?`Ý ${x.y}. `:''}`+x.b.map(b=>`${b[1]} (${F(b[0])})`).join('\n')).join('\n'),barem:y.map(x=>({y:x.y,d:x.d,t:x.t,nd:x.b.map(b=>`${F(b[0])}: ${phang(b[1])}`).join(' / ')})),diem:d,hinh:z.hinh?[z.hinh]:[],pham:'',kn:y.map(x=>[x.y,knY(k+'.'+m.id,x)])}};
const layLuot=(ds,k)=>{const g=S.gan.van,lau=ds.slice().sort((a,b)=>g.lastIndexOf(k+a.id)-g.lastIndexOf(k+b.id)||0),x=pick(lau.slice(0,Math.max(1,Math.ceil(ds.length/3))));nhoGan('van',[k+x.id]);return x};
/* thứ Bảy: một tuần đoạn 200 chữ, một tuần bài 400 chữ */
const baiViet=()=>{const n=S.ses.filter(x=>x.kind==='viet'&&x.done).length,ngan=n%2===0,x=layLuot(VAN_BAI.filter(y=>ngan?y.loai==='doan200':y.loai!=='doan200'),'b.'),B=ngan?DOAN_BAREM.map(([a,d],i)=>({y:'abcde'[i],d,nd:a})):BAI_BAREM.map(([a,d],i)=>({y:'abcdefg'[i],d,nd:a}));return{id:x.id,t:x.t,q:x.q,y:x.y,s:'',barem:B,diem:ngan?2:4,pham:''}};
const doanNgan=()=>{const x=layLuot(VAN_DOAN,'n.');return{id:x.id,t:x.t,q:x.q,y:x.y,s:'',barem:[{y:'a',d:.5,nd:'Đủ 5–7 câu, đúng chủ đề'},{y:'b',d:.5,nd:'Đúng yêu cầu đi kèm, gạch chân đúng chỗ'},{y:'c',d:.5,nd:'Chi tiết cụ thể, câu nối nhau mạch lạc'},{y:'d',d:.5,nd:'Chính tả, dấu câu, ngữ pháp'}],diem:2,pham:''}};
/* Đề thi thử Tiếng Anh: 40 câu, đúng số câu từng dạng của đề Hà Nội */
const DANGTHI={bien:/^(Biển|Thông báo|Tin nhắn)/,sap:/^Sắp xếp/,hoan:/^Chọn câu phù hợp/,gan:/nghĩa gần nhất/,goi:/viết đúng từ/};
const soTu=p=>p.split(/\s+/).length;
const deThiAnh=(o={})=>{const ra=[],da=new Set(),duoc=x=>!o.hoc||giao(knOf(x)),con=(t,re,n,lv=[2,3,4])=>{const c=tron(KHO.filter(x=>x.t===t&&!x.k&&!da.has(x.id)&&duoc(x)&&(re?re.test(x.q):t==='a_gt'?!DANGTHI.bien.test(x.q):true))).sort((a,b)=>(S.seen[a.id]||0)-(S.seen[b.id]||0));for(let i=0;i<n;i++){const j=c.findIndex(x=>x.lv===lv[i%lv.length]),x=c.splice(j<0?0:j,1)[0];if(x){da.add(x.id);ra.push(cauMoi(chuanTN(x),'thi thử'))}}},
 /* ưu tiên bài chưa gặp, rồi tới bài dài bằng đề thật */bai=(loc,n,dai)=>{const d=tron(DOC.filter(x=>x.t==='a_doc'&&loc(x)&&x.q.length>=n&&(!o.hoc||giao(knDoc(x))))).sort((a,b)=>(S.seen[a.q[0].id]||0)-(S.seen[b.q[0].id]||0)||(dai?(soTu(b.p)>=200)-(soTu(a.p)>=200):0))[0];if(d)ra.push(...cauDoc(d,'thi thử',n))};
 con('a_am',/phát âm/,2);con('a_am',/trọng âm/,2);con('a_thi',0,2);con('a_cau',0,1,[3]);con('a_vf',0,2);con('a_tv',0,2,[3,4]);con('a_gt',0,1);con('a_gt',DANGTHI.bien,2);bai(d=>/^tb/.test(d.id),4);con('a_viet',DANGTHI.sap,1,[3]);con('a_viet',DANGTHI.hoan,1,[3]);bai(d=>/^dt/.test(d.id),6,1);bai(d=>/^dh/.test(d.id),6,1);bai(d=>/^ch/.test(d.id),4,1);con('a_viet',DANGTHI.gan,2);con('a_viet',DANGTHI.goi,2);return ra};
/* Toán trắc nghiệm kiểu đề Hưng Yên, Bắc Ninh: 26 câu chọn đáp án, 2 câu đúng sai bốn ý, 6 câu trả lời ngắn.
   Điểm quy đổi của phần mềm: 0,2 + 0,15 mỗi ý + 0,6 = 10 */
const TNPB={can:4,he:2,bpt:2,thucte:2,lg:3,tron:3,pt2:3,hamso:2,gnt:2,khoi:2,tk:4,tong:0};
const deToanTN=(o={})=>{const mo=t=>!o.hoc||S.cfg.on[t],da=new Set(),ra=[],ts=Object.keys(TP).filter(t=>TP[t][0]==='toan'&&mo(t)),lay=(t,lv,kieu)=>{for(let i=0;i<14;i++){const q=chonCau(t,lv,{tranh:[...da],khongXep:1,tatca:!o.hoc,het:i>8});if(!q)return null;let x=q;if(kieu==='tn'){if(q.kind==='so')x=raTN(q)}else if(q.kind!=='so'||q.hinh)x=null;if(x&&!da.has(x.id)){da.add(x.id);return x}da.add(q.id)}return null};
 const tong=o.hoc?Math.min(26,ts.length*4):26,ds=[];for(let v=0;ds.length<tong&&v<8;v++)for(const t of ts)if(ds.length<tong&&(v<(TNPB[t]||2)||v>4)){const q=lay(t,[1,2,1,2,3,2][v%6],'tn');if(q)ds.push(q)}
 ds.forEach(q=>ra.push(cauMoi(q,'thi thử')));for(const t of tron(ts).slice(0,2)){const q=dungDS(t,o);if(q)ra.push(cauMoi(q,'thi thử'))}
 for(const t of tron(ts).slice(0,6)){const q=lay(t,3,'so');if(q)ra.push(cauMoi(q,'thi thử'))}return ra};
/* Câu đúng sai bốn ý, ghép từ bốn phép tính ngắn cùng phần */
const dungDS=(t,o={})=>{const ds=tron(G.filter(g=>g.t===t&&g.lv<=3&&!S.an?.[g.id]&&(!o.hoc||giao(knOf(g))))),b=[];for(const g of ds){if(b.length>=4)break;const q=sinh(g);if(q.kind!=='so'||q.a.length!==1||q.q.length>190||q.hinh||/⟦/.test(q.q))continue;const s=Math.random()<.5,v=s?q.a[0]:saiHayGap(q.a[0]).find(x=>Number.isInteger(q.a[0])?Number.isInteger(x):true);if(v===undefined)continue;b.push([q.q.replace(/\s*\((Có thể n|N)hập phân số[^)]*\)/g,'')+` Kết quả: ${q.lb?.[0]?q.lb[0]+' ':''}${vietSo(v)}${q.u?' '+q.u:''}.`,s,s?'':'Đáp số đúng: '+vietSo(q.a[0])+'.'])}return b.length<4?null:{id:'ds.'+t,t,lv:2,kind:'ds',q:'Mỗi ý sau đúng hay sai?',b,s:'Tính từng ý ra nháp rồi mới kết luận. Ý nào cũng là một câu hỏi riêng.'}};
const diemTN=ds=>{let d=0;for(const x of ds){if(x.v===null||x.v==='(chịu)'||x.v==='(chưa học)')continue;if(x.kind==='ds')d+=x.b.filter((b,i)=>x.v[i]===!!b[1]).length*.15;else if(cham(x,x.v))d+=x.kind==='tn'?.2:.6}return Math.round(d*100)/100},maxTN=ds=>Math.round(ds.reduce((s,x)=>s+(x.kind==='ds'?.6:x.kind==='tn'?.2:.6),0)*100)/100;
/* Đo sức: mỗi lượt mỗi phần một câu, nộp xong mới chọn độ khó lượt sau */
const luotDo=(p,b)=>{const da=b.ans.map(a=>a.id);if(p.r<3)return luot(p.ts.map(T=>cauMoi(chonCau(T.t,bacTest(T.r),{tranh:da,khongXep:1}),'đầu vào')));const dt=p.sub==='anh'?'a_doc':p.sub==='van'?'v_doc':null;if(p.r===3&&dt&&S.cfg.on[dt]){const d=chonDoc(dt,2);if(d)return luot(d.q.map((q,i)=>({...cauMoi(chuanTN(q),'đầu vào'),doc:1,so:`${i+1}/${d.q.length}`})))}return canKiem(b)?soanKiem(b):null};
/* Lượt gỡ: cùng dạng vừa sai, đề khác */
const soanGo=(sai,b,toi)=>{const co=new Set(),da=b.ans.map(a=>a.id),ra=[];for(const x of sai){if(x.p||x.kind==='xep'||x.chuahoc||/^ds\./.test(x.id))continue;const ten=cachGiai(x).ten,k=x.t+ten;if(co.has(k)||ra.length>=toi)continue;co.add(k);const g=G.find(y=>y.id===x.id);let q;if(g)q=sinh(g);else{const c=KHO.filter(y=>y.t===x.t&&!y.xep&&!y.k&&!y.de&&giao(knOf(y))&&!da.includes(y.id)&&!ra.some(z=>z.id===y.id)&&cachGiai({...y,dung:y.op[0]}).ten===ten).sort((p,q)=>(S.seen[p.id]||0)-(S.seen[q.id]||0)||Math.abs(p.lv-x.lv)-Math.abs(q.lv-x.lv))[0];q=c?chuanTN(c):chonCau(x.t,x.lv,{khongXep:1,tranh:[...da,...ra.map(z=>z.id)]})}if(q)ra.push(cauMoi(q,'gỡ lại'))}return ra};
/* Kiểm lại: từ 40% câu trả lời nhanh bất thường thì cuối buổi hỏi thêm 5 câu mới, đúng 4 thì công nhận cả buổi */
const SOKC=5,DATKC=4;
const voi=b=>{const a=chinh(b).filter(coLam);return a.length>=8&&a.filter(x=>x.nhanh).length/a.length>=.4};
const canKiem=b=>/^(bai|dauvao)$/.test(b.kind)&&!b.them&&!b.kl&&voi(b);
const soanKiem=b=>{const da=b.ans.map(a=>a.id),n=tron(chinh(b).filter(a=>a.nhanh&&!/_doc$/.test(a.t))),ts=[...new Set(n.map(a=>a.t))],ds=[];if(!ts.length)ts.push(...moC(b.sub).filter(t=>!/_doc$/.test(t)));for(let i=0;ds.length<SOKC&&i<40;i++){const t=ts[i%ts.length],q=chonCau(t,Math.max(2,S.tp[t].lv),{khongXep:1,het:1,tranh:[...da,...ds.map(z=>z.id)]});if(q)ds.push(cauMoi(q,'kiểm lại'))}return{...luot(ds),kc:1}};
const bacTest=r=>{const o=r.map(x=>x.ok);if(!o.length)return 2;if(o.length===1)return o[0]?3:1;return o[0]?(o[1]?4:3):(o[1]?2:1)};
const ketTest=r=>{const[a,b,c]=r.map(x=>x.ok);return a?(b?(c?4:3):(c?3:2)):(b?(c?2:1):1)};
const KHONGLAM=/^\((bỏ trống|chịu|chưa học)\)$/;
const traLoiChu=x=>x.v===null?'(bỏ trống)':x.v==='(chịu)'||x.v==='(chưa học)'?x.v:x.kind==='xep'?'thứ tự '+x.v.map(i=>i+1).join(' – '):x.kind==='tu'?x.v.map(i=>x.tu[i]).join(' '):x.kind==='ds'?x.b.map((b,i)=>abc(i)+(x.v[i]==null?'?':x.v[i]?'Đúng':'Sai')).join('\n'):x.kind==='gh'?x.b.map((b,i)=>phang(b[0])+' → '+phang(x.phai[x.v[i]]??'?')).join('\n'):phang([].concat(x.v).join('; '));
/* Nộp một lượt: chấm hết, ghi nhật ký, trả về câu sai để chữa.
   het: hết giờ, câu trống coi là chưa kịp làm. du: đề thi và thử thách, luôn giữ đủ mẫu số, câu trống chỉ mất điểm chứ không tính là yếu phần đó */
const PHU=/^(gỡ lại|kiểm lại)$/;
const nopLuot=(b,L,o={})=>{o={du:/^(thu|thithu)$/.test(b.kind),...o};const tu=b.ans.length,sai=[],on={};let day=0,vt=-1,c=0;
 for(const x of L.ds){let go='';if(voNghia(x,x.v)){go=/^(so|go)$/.test(x.kind)?[].concat(x.v).join('; '):'làm chưa hết các ý';x.v=null}const trong=x.v===null,chua=trong&&!!o.du;if(trong&&o.het&&!o.du){b.bo.push({id:x.id,t:x.t,at:Date.now(),vi:'hết giờ',ms:Math.round(x.ms)});continue}
  const kn=/^ds\./.test(x.id)?null:knOf(x),ngoai=kn?!giao(kn):!S.cfg.on[x.t],ch=x.v==='(chưa học)',co=x.v!==null&&x.v!=='(chịu)'&&!ch,ok=co&&cham(x,x.v),nhieu=/^(xep|tu|gh|ds)$/.test(x.kind);if(x.kind==='tn'&&co){day=x.vt>=0&&x.vt===vt?day+1:1;vt=x.vt}else{day=0;vt=-1}
  const r={at:x.at||Date.now(),id:x.id,t:x.t,lv:x.lv,m:x.mode,q:phang(x.q).slice(0,260),a:traLoiChu(x),dung:phang(dapAn(x)),ok,ms:Math.round(x.ms)};if(kn)r.k=kn;if(ngoai)r.ngoai=1;if(ch){r.chuahoc=1;if(ngoai)r.chac=0;else if(kn&&baoChuaHoc(kn))r.chac=1}if(x.chac)r.khongchac=1;if(x.no)r.no=x.no;if(x.msc!=null)r.chon=Math.round(x.msc);if(nhieu)r.xep=1;if(trong)r.trong=1;if(go)r.go=go.slice(0,60);
  if(co&&x.msc!=null&&x.msc<nguongDoan(x))r.nhanh=1;if(x.kind==='tn'&&co&&day>=6&&x.msc!=null&&x.msc<8000)r.lap=1;
  if(co&&!ok){const l=x.kind==='so'?doanLoi(x,[].concat(x.v)):'';if(l)r.loi=l;if(r.nhanh)r.doan=1}
  if(!co&&!ch)r.ld=x.v===null?'Bỏ trống':'Hổng kiến thức';if(x.xem)r.xem=1;if(x.doc)r.doc=1;if(x.sr)r.sr=1;
  if(nhieu&&x.kind!=='xep')r.q=phang(x.q+(x.kind==='tu'?' '+x.tu.join(' / '):' '+x.b.map((b,i)=>x.kind==='ds'?abc(i)+b[0]:b[0]).join('; '))).slice(0,400);if(x.doi.length>1&&!nhieu){r.doi=x.doi.slice(-6).map(v=>phang([].concat(v).join('; ')));const d0=!KHONGLAM.test(String(x.doi[0]))&&cham(x,x.doi[0]);r.dk=d0===ok?(ok?'':'sai sang sai'):ok?'sai sang đúng':'đúng sang sai'}
  if(!chua||x.ms>0){S.seen[x.id]=(S.seen[x.id]||0)+1;if(!x.doc&&G.some(g=>g.id===x.id)){const p=S.gap[x.id]??=[];p.push(maBan(x));if(p.length>150)p.shift()}}const ng=x.doc||nhieu||x.kind==='go'?Infinity:tocDo(TP[x.t][0]);r.cham=ng===Infinity?1e12:ng;
  /* phần lớp chưa học: chỉ ghi nhật ký, không đụng tới bậc, sổ lỗi, lịch ôn hay thưởng */if(ngoai||ch){}else if(!co&&!chua)(b.tre??=[]).push({id:x.id,t:x.t,lv:x.lv,m:x.mode,...(x.p?{p:1}:{})});else if(b.kind==='dauvao'){if(!ok)soSai(x,false,true)}else if(!chua){if(kn)soSai(x,ok,true);if(x.mode==='ôn lại')(on[x.t]??=[]).push(ok);else if(!PHU.test(x.mode))ghiDiem(r,b.id)}
  if(nghi1(r)>ng)r.lau=1;delete r.cham;if(o.phu)r.phu=1;b.ans.push(r);if(!ok&&!ch)sai.push({i:b.ans.length-1,id:x.id,t:x.t,lv:x.lv,q:x.q,s:x.s,d:dapAn(x),dung:x.dung,ten:x.ten,p:x.p,kind:x.kind,hinh:x.hinh,b:x.b,tu:x.tu,op:x.op,a:x.a,lb:x.lb,u:x.u,tol:x.tol,xao:x.xao,can:x.can,phai:x.phai,dau:x.dau,goi:x.goi,...(trong?{trong:1}:{}),...(!co?{chiu:1}:{}),...(ngoai?{ngoai:1}:{})});
  if(!ngoai&&!ch)c=ok?c+1:0;if(c>S.rec.chuoi&&b.kind!=='dauvao')S.rec.chuoi=c}
 for(const[t,a]of Object.entries(on)){const T=S.tp[t];if(!T.ms)continue;if(a.every(Boolean)){T.ms.st=Math.min(2,T.ms.st+1);T.ms.due=congNgay(Date.now(),HEN[T.ms.st])}else hongOn(t,b)}
 soDoc(b.ans.slice(tu));sai.sort((x,y)=>(x.trong||0)-(y.trong||0));const tong=b.ans.length-tu;if(L.kc)b.kl=tong-sai.length>=DATKC?'đạt':'chưa đạt';const moiA=b.ans.slice(tu),chuahoc=moiA.filter(x=>x.chuahoc).length,tr=moiA.filter(x=>!x.ngoai&&!x.chuahoc);return{dung:tong-sai.length-chuahoc,tong:tong-(o.du?0:chuahoc),sai,trong:sai.filter(x=>x.trong).length,bo:L.ds.length-tong,chuahoc,hoc:[tr.filter(x=>x.ok).length,tr.length]}};
/* Bài đọc sai từ 40% số câu: ba hôm sau giao một bài khác cùng kiểu */
const soDoc=a=>{const g={};for(const r of a)if(r.doc&&!r.trong&&!r.ngoai&&!r.chuahoc)(g[r.id.slice(0,r.id.lastIndexOf('.'))]??=[]).push(r);for(const[id,x]of Object.entries(g)){const d=DOC.find(y=>y.id===id);if(!d||x.filter(r=>!r.ok).length/x.length<.4)continue;S.docno=S.docno.filter(y=>!(y.t===d.t&&y.loai===loaiDoc(d))).concat({id,t:d.t,loai:loaiDoc(d),lv:d.lv,due:congNgay(Date.now(),3)})}};
const ketDo=(b,p)=>{if(!duSuc(b)||b.kl==='chưa đạt'){b.huy=1;return}for(const T of p.ts){if(!T.r.length)continue;const lv=ketTest(T.r),t=S.tp[T.t];t.lv=t.tested=t.goc=lv;t.last=Date.now();if(lv===1)t.tom=1;b.chg.push({t:T.t,tu:0,den:lv,vi:`đầu vào: đúng ${T.r.filter(x=>x.ok).length}/${T.r.length} câu`})}
 if(p.dr?.length){const t=p.sub==='anh'?'a_doc':'v_doc',n=p.dr.filter(Boolean).length,k=n/p.dr.length,lv=k>=.8?3:k>=.5?2:1,T=S.tp[t];T.lv=T.tested=T.goc=lv;T.last=Date.now();b.chg.push({t,tu:0,den:lv,vi:`đầu vào: đúng ${n}/${p.dr.length} câu`})}S.test[b.sub]=Date.now()};
const ketBuoi=(b,vi)=>{b.end=Date.now();b.done=true;b.vi=vi;b.giao=giaoTho(b);b.luc0=S.cfg.moc.luc;if(canKiem(b))b.kl='chưa đạt';tinhTre(b);locNhanh(b);if(b.kind!=='dauvao')b.chg.push(...xetBac());for(const k of moC('toan').concat(moC('anh'),moC('van')))if(S.tp[k].goc==null&&S.tp[k].last)S.tp[k].goc=S.tp[k].lv;delete b.e;S.ses.push(b);S.cur=null;soatChot();luu()};
/* ===== Phần thưởng: 5 điều kiện, tính từ ngày bắt đầu, 4 tuần + 2 tuần gia hạn ===== */
const chinh=b=>b.ans.filter(a=>!PHU.test(a.m)),coLam=a=>!a.trong&&!KHONGLAM.test(a.a);
/* Có làm thật không: tính trên toàn bộ câu giao lần đầu của cả buổi, kể cả câu chưa mở và phần chưa tới lượt. Vòng gỡ và kiểm lại không tính */
const giaoTho=b=>{const da=chinh(b).length+(b.bo||[]).filter(x=>x.vi==='hết giờ').length,kh=(b.e?.phan||[]).filter(p=>p.k==='de'&&!p.kc).reduce((s,p)=>s+(p.sl??p.L?.ds.length??(p.n?soCau(p.n):0)),0);return Math.max(da,b.giao||0,kh)};
/* câu con báo lớp chưa học, mà phần đó cũng chưa ai xác nhận, thì bỏ khỏi mẫu số */
const giaoB=b=>giaoTho(b)-chinh(b).filter(a=>a.chuahoc&&!a.chac).length;
const noLuc=b=>{const co=chinh(b).filter(coLam).length,tong=giaoB(b);return{co,tong,tl:tong?co/tong:0}};
/* Đo sức cho phép báo chịu nhiều hơn, vì chịu là câu trả lời thật thà */
const mucLuc=b=>(b.kind==='dauvao'?Math.min(50,S.cfg.moc.luc):b.luc0??S.cfg.moc.luc)/100;
const canLam=b=>Math.ceil(giaoB(b)*mucLuc(b)-1e-9);
const duSuc=b=>{if(b.kind==='viet')return true;const n=noLuc(b);if(!n.tong)return b.kind==='thithu';return n.co>=Math.min(8,n.tong)&&n.co>=canLam(b)};
/* Buổi được công nhận trong lịch tuần: đủ câu, và nếu làm quá nhanh thì đã qua vòng kiểm lại */
const nhanB=b=>duSuc(b)&&b.kl!=='chưa đạt';
const buaB=b=>{const a=chinh(b);return a.length>=8&&a.filter(x=>x.doan||x.lap).length/a.length>=.25};
/* Buổi trả lời quá nhanh mà chưa qua kiểm lại: câu đúng nhanh chưa dùng để lên bậc */
const locNhanh=b=>{if(!voi(b))return;b.voi=1;if(b.kl==='đạt')return;for(const T of Object.values(S.tp))T.h=T.h.filter(y=>!(y.s===b.id&&y.nh))};
/* Câu bỏ trống, chịu: chỉ trong buổi được công nhận mới coi là chưa biết */
const tinhTre=b=>{const d=b.tre||[];delete b.tre;if(b.huy||!b.them&&!duSuc(b))return;for(const x of d){if(PHU.test(x.m)){soSai(x,false,true);continue}soSai(x,false,true);if(b.kind==='dauvao')continue;if(x.m==='ôn lại'){if(S.tp[x.t].ms)hongOn(x.t,b)}else ghiDiem({t:x.t,lv:x.lv,ok:false},b.id)}};
const hopLe=b=>b.done&&!b.them&&!b.huy&&!/^(ngan|on)$/.test(b.kind)&&!buaB(b)&&nhanB(b)&&(b.kind!=='viet'||!!b.duyet);
const hanThuong=(bat=S.bat)=>congNgay(bat,42),DUYETMUON=7;
/* Bậc của một phần tại một thời điểm: đi ngược nhật ký lên xuống bậc. Chưa đo lần nào trước lúc đó thì trả về null */
const doiBac=k=>S.ses.flatMap(b=>(b.chg||[]).filter(c=>c.t===k&&c.tu!==c.den).map(c=>({at:b.start,tu:c.tu,den:c.den})));
const bacLuc=(k,at)=>{let lv=S.tp[k].lv;for(const c of doiBac(k).reverse()){if(c.at<at)break;lv=c.tu||null;if(!c.tu)break}return lv};
/* Đầu kỳ: bậc lúc bắt đầu đợt; phần đo sức sau ngày bắt đầu thì lấy kết quả đo làm mốc */
const dauKy=(k,bat)=>bacLuc(k,bat)??doiBac(k).find(c=>!c.tu)?.den??S.tp[k].lv;
const chiSo=(bat,het,on)=>{const co=Object.keys(TP).filter(k=>on[k]&&S.tp[k].goc!=null&&bacLuc(k,het)!=null),dau=Object.fromEntries(co.map(k=>[k,dauKy(k,bat)])),cuoi=Object.fromEntries(co.map(k=>[k,bacLuc(k,het)]));
 const dinh=k=>Math.max(cuoi[k],...doiBac(k).filter(c=>c.at>=bat&&c.at<het&&c.tu).map(c=>c.den));
 return{dau,cuoi,len:co.filter(k=>cuoi[k]>dau[k]).length,/* phần còn chỗ để lên: đầu kỳ dưới bậc khá. Đầu vào đã cao thì không ép phải lên đủ số */con:co.filter(k=>dau[k]<3).length,sua:new Set((S.sua||[]).filter(x=>x.at>=bat&&x.at<het).map(x=>x.k)).size,tung:co.filter(k=>dinh(k)>dau[k]).length,hong:co.filter(k=>cuoi[k]===1).length,du3:!!(S.test.toan&&S.test.anh&&S.test.van)}};
/* Buổi thuộc đợt. Buổi để dành sang hôm sau thì phải xong trước hạn */
const trongDot=(b,bat,het)=>b.start>=bat&&b.start<het&&(!b.noi||(b.end||0)<het);
const demDot=(bat,het,M)=>{const x=S.ses.filter(b=>trongDot(b,bat,het));return{thu:x.filter(b=>b.kind==='thu'&&b.done&&!buaB(b)&&b.diem>=M.thu).map(b=>b.id),buoi:x.filter(b=>b.kind!=='viet'&&hopLe(b)).map(b=>b.id),viet:x.filter(b=>b.kind==='viet'&&b.done).map(b=>b.id)}};
/* Chốt đợt: giữ cả kết quả lẫn điều kiện lúc chốt. Sau đó chỉ còn bài viết tay nộp đúng hạn được duyệt thêm trong 7 ngày */
const chotThuong=(luc=hanThuong())=>{if(S.chot?.bat===S.bat&&S.chot.moc)return;const M={...S.cfg.moc},on={...S.cfg.on},het=Math.min(luc,hanThuong());S.chot={bat:S.bat,at:Date.now(),het,moc:M,on,reward:S.cfg.reward,...chiSo(S.bat,het,on),...demDot(S.bat,het,M)}};
const soatChot=()=>{if(Date.now()>=hanThuong()&&!(S.cur&&!S.cur.noi&&S.cur.start<hanThuong()))chotThuong()};
const vietDuyet=(id,han)=>{const b=S.ses.find(x=>x.id===id);return!!b?.duyet&&b.duyet<han};
const vietMuon=(id,het)=>{const b=S.ses.find(x=>x.id===id);return!!b?.duyet&&b.duyet>=het};
const thuong=(t=Date.now())=>{const bat=S.bat,het4=congNgay(bat,28),het=hanThuong(),c=S.chot?.bat===bat&&S.chot.moc?S.chot:null,M=c?.moc||S.cfg.moc,n=c||{...chiSo(bat,het,S.cfg.on),...demDot(bat,het,M)},hd=congNgay(c?c.het:het,DUYETMUON);
 const v=n.viet.filter(id=>vietDuyet(id,hd)),buoi=n.buoi.length+v.length,cho=n.viet.length-v.length,muon=c?v.filter(id=>vietMuon(id,c.at)).length:0;
 const chua=t<bat,co=x=>chua?0:x,canLen=n.du3?Math.min(M.len,Math.max(n.con??M.len,n.len)):M.len,cac=[{k:'thu',ten:`Thử thách từ ${M.thu}/20 trở lên`,co:co(n.thu.length),can:M.lan,dv:'lần',dat:co(n.thu.length)>=M.lan},{k:'len',ten:'Phần lên bậc và còn giữ được',co:co(n.len),tung:co(n.tung),can:canLen,dv:'phần',dat:!chua&&n.du3&&co(n.len)>=canLen},...(M.sua?[{k:'sua',ten:'Dạng từng sai, tự làm đúng lại sau 3 và 7 ngày',co:co(n.sua||0),can:M.sua,dv:'dạng',dat:co(n.sua||0)>=M.sua}]:[]),{k:'hong',ten:`Phần còn 1 vạch, tối đa ${M.hong}`,co:n.hong,can:M.hong,dv:'phần',nguoc:1,dat:n.du3&&n.hong<=M.hong},{k:'buoi',ten:'Buổi học tử tế',co:co(buoi),can:M.buoi,dv:'buổi',dat:co(buoi)>=M.buoi}];
 return{cac,du:cac.every(x=>x.dat),tuan:chua?0:Math.floor((dauNgay(t)-bat)/(7*NG)+.01)+1,het4,het,cho,muon,hanDuyet:hd,qua:t>=het,chot:!!c,dau:n.dau,cuoi:n.cuoi,ten:c?.reward??S.cfg.reward}};
/* Trao thưởng: khóa kết quả ngay lúc đó */
const traoThuong=()=>{if(!thuong().du)return false;chotThuong(Date.now()+1);S.trao=Date.now();return true};
/* Đợt mới: cất đợt cũ vào sổ, bậc đầu kỳ tính lại từ ngày bắt đầu mới */
const moDot=(bat,ten)=>{const g=thuong();S.dotcu.push({bat:S.bat,ten:g.ten,trao:S.trao,cat:Date.now(),het:g.chot?S.chot.het:Date.now(),cac:g.cac.map(({ten,co,can,dat,nguoc})=>({ten,co,can,dat,...(nguoc?{nguoc}:{})}))});S.bat=dauNgay(bat);S.chot=null;S.trao=0;if(ten)S.cfg.reward=ten};
/* Sửa ngày khi nhập nhầm: chỉ được khi đợt chưa chốt */
const suaNgay=bat=>{if(S.chot?.moc&&S.chot.bat===S.bat)return false;S.bat=dauNgay(bat);S.chot=null;return true};
/* ===== Tóm tắt cho người lớn ===== */
const XEP=k=>{const T=S.tp[k];if(!S.cfg.on[k])return'Chưa mở';if(!T.tested&&!T.last&&T.goc==null)return'Chưa kiểm tra';return T.lv>=3?(xacNhan(k)?'Vững':'Chờ xác nhận'):T.lv===2?'Tạm':'Hổng'};
/* Vững: 10 câu gần nhất từ bậc 3 tự làm đúng từ 8 câu khác nhau (Toán đổi số thì là câu khác), trải ít nhất 2 ngày, và có câu làm đúng cách nhau từ 7 ngày. Đọc hiểu cần ít nhất 2 bài */
const xacNhan=k=>{const a=S.ses.filter(b=>b.kind!=='dauvao').flatMap(b=>b.ans).filter(x=>x.t===k&&x.lv>=3&&!PHU.test(x.m)&&!x.trong&&!x.ngoai&&!x.chuahoc),tu=x=>x.ok&&!x.xem&&!x.nhanh,w=a.slice(-10),d=a.filter(tu);if(w.length<10||new Set(w.filter(tu).map(x=>x.id+'|'+(x.q||''))).size<8||new Set(w.map(x=>ngay(x.at))).size<2||d.at(-1).at-d[0].at<7*NG)return false;return!/_doc$/.test(k)||new Set(w.map(x=>x.id.slice(0,x.id.lastIndexOf('.')))).size>=2};
const uocLuong=k=>!!S.tp[k].tested&&!S.ses.some(b=>b.kind!=='dauvao'&&b.ans.some(a=>a.t===k&&!PHU.test(a.m)));
/* Tách kết quả lần đầu, sau khi chữa và lúc kiểm tra lại */
const baoTuan=(t=Date.now())=>{const a=S.ses.concat(S.cur?[S.cur]:[]).filter(b=>b.kind!=='dauvao').flatMap(b=>b.ans).filter(x=>t-x.at<7*NG&&x.at<=t&&!x.ngoai&&!x.chuahoc),lai=/^(câu từng sai|ôn lại)$/;return Object.keys(TP).map(k=>{const x=a.filter(y=>y.t===k),m=x.filter(y=>!PHU.test(y.m)&&!lai.test(y.m)),g=x.filter(y=>y.m==='gỡ lại'),l=x.filter(y=>lai.test(y.m));return{k,n:m.length,tu:m.filter(y=>y.ok&&!y.xem&&!y.nhanh).length,nhanh:m.filter(y=>y.ok&&!y.xem&&y.nhanh).length,xem:m.filter(y=>y.ok&&y.xem).length,trong:m.filter(y=>!coLam(y)).length,go:[g.filter(y=>y.ok).length,g.length],lai:[l.filter(y=>y.ok).length,l.length]}}).filter(r=>r.n+r.go[1]+r.lai[1])};
const demB=b=>{const a=chinh(b),g=b.ans.filter(x=>x.m==='gỡ lại');return`đúng ${a.filter(x=>x.ok).length}/${a.length}${a.some(x=>!coLam(x))?`, bỏ trống hoặc chịu ${a.filter(x=>!coLam(x)).length}`:''}${g.length?`, gỡ lại ${g.filter(x=>x.ok).length}/${g.length}`:''}`};
const ngheo=b=>{const doan=b.ans.filter(a=>a.doan).length,ra=b.away.reduce((s,x)=>s+x.ms,0),im=b.idle.reduce((s,x)=>s+x.ms,0);return{doan,lap:b.ans.filter(a=>a.lap).length,ra,rn:b.away.length,im,in:b.idle.length}};
const chuaTB=b=>{const c=b.ans.filter(a=>a.chua);return c.length?`, xem chữa bài trung bình ${Math.round(c.reduce((s,a)=>s+a.chua,0)/c.length/1000)} giây/câu`:''};
const canhBao=()=>{const o=[],t=Date.now(),g=S.ses.filter(s=>t-s.start<7*NG);const tong=g.reduce((a,b)=>{const n=ngheo(b);a.d+=n.doan;a.l+=n.lap;a.r+=n.rn;a.ms+=n.ra;a.i+=n.im;return a},{d:0,l:0,r:0,ms:0,i:0});
 if(tong.d>=4)o.push(`7 ngày qua có ${tong.d} câu sai mà trả lời quá nhanh, có thể chưa đọc hết đề.`);if(tong.l>=3)o.push(`7 ngày qua có ${tong.l} câu chọn nhanh và cùng một vị trí nhiều câu liền. Nên hỏi con cách làm vài câu.`);for(const b of g)if(b.voi)o.push(`Buổi ${b.no} ngày ${vnNgay(b.start)} trả lời rất nhanh nhiều câu. ${b.kl==='đạt'?'Con làm đúng vòng kiểm lại nên buổi vẫn được tính.':b.kl?'Con chưa qua vòng kiểm lại nên buổi chưa được tính.':'Câu đúng quá nhanh chưa dùng để lên bậc.'}`);for(const b of g)if(b.done&&!b.them&&!duSuc(b))o.push(`Buổi ${b.no} ngày ${vnNgay(b.start)} mới trả lời ${noLuc(b).co}/${noLuc(b).tong} câu được giao nên không tính là buổi học.`);if(tong.r>=3)o.push(`7 ngày qua rời màn hình học ${tong.r} lần, tổng ${doi(tong.ms)}.`);if(tong.i>=6e5)o.push(`7 ngày qua ngồi không thao tác tổng ${doi(tong.i)}.`);
 const dx=g.flatMap(s=>s.ans).filter(a=>a.dk==='đúng sang sai').length;if(dx>=3)o.push(`7 ngày qua có ${dx} câu đang đúng lại sửa thành sai.`);const sr=g.flatMap(s=>s.ans).filter(a=>a.sr).length;if(sr)o.push(`7 ngày qua có ${sr} câu sửa đáp án sau khi rời màn hình.`);const cho=giayCho().length;if(cho)o.push(`Có ${cho} bài giấy chờ chấm trong mục Chấm bài.`);for(const b of S.baoHoc||[])if(b.chac)o.push(`Con báo chưa học “${KN[b.k][1]}” ${b.n} lần, trong khi phần này đã được xác nhận là đang học hoặc đã học. Bố mẹ xem lại một lần ở mục Bài trên lớp.`);for(const b of g)if(b.suco)o.push(`Buổi ${b.no} ngày ${vnNgay(b.start)}: ${b.suco}`);if(S.ses.length&&t-S.ses.at(-1).start>3*NG)o.push(`Đã ${Math.floor((t-S.ses.at(-1).start)/NG)} ngày chưa học buổi nào.`);
 for(const s of Object.keys(SUB)){const h=Object.keys(TP).filter(k=>TP[k][0]===s&&XEP(k)==='Hổng').map(k=>TP[k][1].toLowerCase());if(h.length)o.push(`${SUB[s]} đang hổng: ${h.join('; ')}. Phần mềm sẽ ưu tiên mấy phần này.`)}return o};
const tomTat=()=>{const l=['TÓM TẮT ÔN THI VÀO 10, xuất '+vnNgay(Date.now())+' '+gio(Date.now()),''];const t=Date.now();
 l.push('Buổi đã học: '+S.ses.length+' (7 ngày qua: '+S.ses.filter(s=>t-s.start<7*NG).length+'/'+tongTuan()+')');
 for(const s of Object.keys(SUB))l.push('',SUB[s]+':',...Object.keys(TP).filter(k=>TP[k][0]===s).map(k=>`- ${TP[k][1]}: ${XEP(k)}${uocLuong(k)?' (ước lượng từ bài đo sức)':''}`+(S.cfg.on[k]?`, bậc ${BAC[S.tp[k].lv]}`:'')));
 const bt=baoTuan();if(bt.length)l.push('','7 ngày qua, từng phần:',...bt.map(r=>`- ${TP[r.k][1]}: tự làm đúng ${r.tu}/${r.n}${r.nhanh?`, đúng nhưng quá nhanh ${r.nhanh}`:''}${r.xem?`, đúng nhờ mở lý thuyết ${r.xem}`:''}${r.trong?`, bỏ trống hoặc chịu ${r.trong}`:''}${r.go[1]?`, sau chữa đúng ${r.go.join('/')}`:''}${r.lai[1]?`, kiểm tra lại đúng ${r.lai.join('/')}`:''}`));
 l.push('','Các buổi gần đây:');for(const b of S.ses.slice(-14)){const n=ngheo(b);l.push(`- ${vnNgay(b.start)} ${gio(b.start)} ${TENB[b.kind]} ${SUB[b.sub]||''}: ${phut(b.act)} phút, ${demB(b)}${chuaTB(b)}, rời màn hình ${n.rn} lần, nghi đoán nhanh ${n.doan}${b.diem!=null?`, thử thách ${b.diem}/20`:''}${b.diemthi!=null?`, thi thử ${F(b.diemthi,2)} điểm`:''}${b.tam&&b.tam!=='thuong'?`, đầu buổi báo ${b.tam==='met'?'hơi mệt':'sung sức'}`:''}${b.giay?.length?`, bài viết tay ${b.giay.map(g=>phut(g.ms)+' phút').join(' + ')}`:''}`+(b.done?'':' (bỏ dở)'));b.chg.filter(c=>c.tu).forEach(c=>l.push(`    ${TP[c.t][1]}: ${c.tu===c.den?'':BAC[c.tu]+' sang '+BAC[c.den]+', '}${c.vi}`))}
 const tg=thuong();l.push('',`Phần thưởng ${tg.ten} (tính từ ${vnNgay(S.bat)}):`,...tg.cac.map(c=>`- ${c.ten}: ${c.co}${c.nguoc?'':'/'+c.can}${c.tung>c.co?`, từng lên ${c.tung}`:''}${c.dat?' (đạt)':''}`));const cb=canhBao();if(cb.length)l.push('','Cần chú ý:',...cb.map(x=>'- '+x));return l.join('\n')};

/* Câu trả lời mẫu, dùng khi tự kiểm tra */
const traDung=x=>x.kind==='tn'?x.dung:x.kind==='go'?x.a[0]:x.kind==='tu'?(()=>{const t=x.tu,c=gonChu(x.a[0]);const di=da=>{if(da.length===t.length)return gonChu(da.map(i=>t[i]).join(' '))===c?da:null;for(let i=0;i<t.length;i++){if(da.includes(i))continue;const u=gonChu([...da,i].map(j=>t[j]).join(' '));if(c.startsWith(u)){const k=di([...da,i]);if(k)return k}}return null};return di([])})():x.kind==='ds'?x.b.map(b=>!!b[1]):x.kind==='gh'?x.b.map(b=>x.phai.indexOf(b[1])):x.kind==='xep'?x.b.map((_,i)=>i):x.a.map(a=>phang(String(a).replace('.',',')));
const traSai=x=>x.kind==='tn'?x.op.find(y=>y!==x.dung):x.kind==='go'?'zzz':x.kind==='tu'?x.tu.map((_,i)=>i):x.kind==='ds'?x.b.map((b,i)=>i?!!b[1]:!b[1]):x.kind==='gh'?(v=>[v[1],v[0],...v.slice(2)])(x.b.map(b=>x.phai.indexOf(b[1]))):x.kind==='xep'?x.xao:x.a.map(()=>'99999');
