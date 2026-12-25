/* ===== Dữ liệu chung ===== */
/* Phần lõi: dữ liệu, soạn bài, chấm, tự đánh giá, phần thưởng. Không đụng tới màn hình. */
const KEY='onthi10.v1',PB='3.0';
const SUB={toan:'Toán',anh:'Tiếng Anh',van:'Ngữ văn'};
const TP={can:['toan','Căn thức, rút gọn',1],he:['toan','Hệ phương trình',1],bpt:['toan','Phương trình, bất phương trình',1],thucte:['toan','Toán thực tế lập hệ',1],lg:['toan','Hệ thức lượng',1],tron:['toan','Đường tròn, tiếp tuyến',1],
pt2:['toan','Phương trình bậc hai, Viète',0],hamso:['toan','Hàm số y = ax²',0],gnt:['toan','Góc nội tiếp, tứ giác nội tiếp',0],khoi:['toan','Trụ, nón, cầu',0],tk:['toan','Thống kê, xác suất',0],
a_am:['anh','Phát âm, trọng âm',1],a_thi:['anh','Thì của động từ',1],a_cau:['anh','Điều kiện, câu ước, so sánh',1],a_vf:['anh','to V, V-ing, giới từ',1],a_tv:['anh','Từ vựng',1],a_gt:['anh','Giao tiếp, biển báo',1],a_viet:['anh','Tìm lỗi, viết lại câu',1],a_doc:['anh','Đọc hiểu, điền từ',1],a_hk2:['anh','Tường thuật, mệnh đề quan hệ',0],
v_tv:['van','Tiếng Việt',1],v_tt:['van','Biện pháp tu từ',1],v_viet:['van','Kĩ năng viết',1],v_doc:['van','Đọc hiểu',1]};
const BAC=['','căn bản','trung bình','khá','khó'];
const bam=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of s){const k=c.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
let KHO=[],DOC=[];
const themCau=(rows)=>rows.forEach(([t,lv,q,o,s])=>{if(!TP[t])return;const op=Array.isArray(o)?o:String(o).split('|');const id=t+'.'+bam(q+op[0]);if(!KHO.some(x=>x.id===id))KHO.push({id,t,lv,q,op,s})});
const themDoc=(rows,t)=>rows.forEach(d=>{if(!DOC.some(x=>x.id===d.id))DOC.push({id:d.id,t,lv:d.lv,ten:d.t,p:d.p,q:d.q.map(([q,o,s],i)=>({id:d.id+'.'+i,t,lv:d.lv,q,op:String(o).split('|'),s,ten:d.t,p:d.p}))})});
const dungKho=()=>{KHO=[];DOC=[];themCau(TOAN_TN);themCau(ANH);for(const x of CHUNGMINH)KHO.push({...x,xep:1});themCau(VAN);themDoc(ANH_DOC,'a_doc');themDoc(VAN_DOC,'v_doc');
 for(const u of S?.upd||[]){themCau(u.cau||[]);themDoc(u.docAnh||[],'a_doc');themDoc(u.docVan||[],'v_doc');(u.bo||[]).forEach(id=>{KHO=KHO.filter(x=>x.id!==id);DOC=DOC.filter(x=>x.id!==id)})}
 KHO.forEach((x,i)=>x.de=(x.t[0]==='v'?[3,5]:[3]).includes(bamSo(x.id)%7))};
const bamSo=s=>parseInt(s.split('.').pop().slice(-6),36)||0;
/* ===== Trạng thái, lưu trên máy ===== */
let S=null,luuDuoc=true;
const SO0={toan:15,phuAnh:15,anh:45,phuToan:6,van:20,vanAnh:10};
const moi=()=>({v:3,noi:[],luat:0,made:Date.now(),admin:null,ten:'',cfg:{so:{...SO0},show:45,show1:35,max:70,khoa:15,quota:{toan:1,anh:2,van:1,viet:1,thu:1},on:Object.fromEntries(Object.entries(TP).map(([k,v])=>[k,!!v[2]])),reward:'GAN V100 MagLev',moc:{thu:16,lan:2,len:5,hong:1,buoi:22}},tp:Object.fromEntries(Object.keys(TP).map(k=>[k,{lv:2,h:[],last:0,ms:null}])),test:{},seen:{},wrong:[],ses:[],cur:null,ev:[],rec:{chuoi:0,thu:0},exp:0,upd:[],bat:0,trao:0});
const batDauMoi=t=>{const d=new Date(t),n=(d.getDay()+6)%7;return n===0?dauNgay(t):congNgay(dauTuan(t),7)};
/* Mở dữ liệu cũ: giữ nguyên tiến độ, chuyển sang cách học 45 phút */
/* Buổi bố mẹ làm thử ngày 25/12 lẫn vào dữ liệu của con: gỡ ra khi khôi phục từ bản cũ */
const THU25='bmy2dwakb',SAI25=['a_thi.1yxy5au203d','a_am.12yekwdwbv8','a_vf.hjvag7b6h3','a_cau.ynecgmcigy','a_gt.1bk0vw4x8od','a_cau.7glhzenrng','a_am.19428tg8qvs'];
const goThu=x=>{const cu=x.ses.filter(b=>b.id===THU25).concat(x.cur?.id===THU25?[x.cur]:[]),dau=cu.length||Object.values(x.tp).some(T=>(T.h||[]).some(y=>y.s===THU25));if(!dau)return x;
 x.ses=x.ses.filter(b=>b.id!==THU25);x.ses.forEach((b,i)=>b.no=i+1);if(x.cur?.id===THU25)x.cur=null;x.wrong=x.wrong.filter(w=>!SAI25.includes(w.id));for(const T of Object.values(x.tp))T.h=(T.h||[]).filter(y=>y.s!==THU25);const c=x.ses.filter(b=>b.kind!=='dauvao');if(!c.length)x.rec={chuoi:0,thu:0};return x};
/* Bản 2 tính cả 15 giây khóa vào tốc độ nên chấm nửa điểm oan: trả lại đủ điểm */
const traDiem=x=>{for(const b of x.ses){const d={};for(const a of b.ans||[])if(a.lau){if(a.ok&&!a.xem)d[a.t]=(d[a.t]||0)+1;delete a.lau}for(const t in d)for(const y of x.tp[t]?.h||[])if(d[t]&&y.s===b.id&&y.d===.5){y.d=1;d[t]--}}return x};
/* Mở dữ liệu cũ (bản 1, bản 2): giữ nguyên tiến độ */
const vaS=o=>{const m=moi(),cu=!(o.v>=2),cu2=!(o.v>=3),c=o.cfg||{};let x={...m,...o,v:3,cfg:{...m.cfg,...c,so:{...SO0,...c.so},quota:{...m.cfg.quota,...c.quota},on:{...m.cfg.on,...c.on},moc:{...m.cfg.moc,...c.moc}},tp:{...m.tp,...o.tp}};delete x.cfg.goal;
 if(cu){x.cfg.show=45;x.cfg.max=70;x.cfg.reward=c.reward||m.cfg.reward;if(o.cur){const b=o.cur;b.end=b.ans?.at(-1)?.at||b.start;b.vi='bỏ dở';delete b.e;delete b.xl;x.ses=[...x.ses,b];x.cur=null}
  if((o.ses||[]).length&&!(o.upd||[]).some(u=>u.id==='dieu-chinh-2026-12-24'))for(const[k,v]of[['he',2],['bpt',3],['tron',1]]){x.cfg.on[k]=true;if(!x.tp[k].tested)x.tp[k].lv=v}
  if((o.ses||[]).length)x.cu=1}
 for(const k of Object.keys(TP)){const T=x.tp[k];if(T.goc==null&&(T.tested||T.last||(cu&&x.cu&&['he','bpt','tron'].includes(k))))T.goc=T.tested||T.lv}
 if(cu2){x=traDiem(goThu(x));if(x.cur){const b=x.cur;b.end=b.ans?.at(-1)?.at||b.start;b.vi='bỏ dở';delete b.e;x.ses.push(b);x.cur=null}}
 if(!x.bat)x.bat=batDauMoi(Date.now());return x};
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
 else if(c==='~'){o+=u?'</u>':'<u>';u=!u;i++}
 else{o+=c==='\n'?'<br>':esc(c);i++}}return o+(u?'</u>':'')};return go('')};
const phang=s=>String(s??'').replace(/«([^«»|]*)\|([^«»|]*)»/g,'($1)/($2)').replace(/\^\{2\}/g,'²').replace(/\^\{3\}/g,'³').replace(/[_^]\{([^}]*)\}/g,'$1').replace(/√\{([^{}]*)\}/g,'√($1)').replace(/~/g,'');
/* ===== Chọn câu ===== */
const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const chuanXep=x=>{let xao;do xao=tron(x.b.map((_,i)=>i));while(chamXep(x,xao));return{id:x.id,t:x.t,lv:x.lv,kind:'xep',q:x.q,b:x.b,can:x.can,xao,s:x.s,hinh:{k:x.hinh,p:{}}}};
const chamXep=(x,v)=>x.b.every((_,i)=>(x.can?x.can[i]:i?[i-1]:[]).every(j=>v.indexOf(j)<v.indexOf(i)));
const chuanTN=x=>x.xep?chuanXep(x):({id:x.id,t:x.t,lv:x.lv,kind:'tn',q:x.q,op:tron(x.op),dung:x.op[0],s:x.s,...(x.p?{p:x.p,ten:x.ten}:{})});
const sinh=g=>{const r=g.f();return{id:g.id,t:g.t,lv:g.lv,kind:'so',q:r.q,a:r.a,lb:r.lb,tol:r.tol,u:r.u,s:r.s,...(HINH[g.id]?{hinh:{k:g.id,p:r.p}}:{})}};
const layTheoId=id=>{const g=G.find(x=>x.id===id);if(g)return sinh(g);const x=KHO.find(x=>x.id===id)||DOC.flatMap(d=>d.q).find(x=>x.id===id);return x?chuanTN(x):null};
/* chọn 1 câu của chuyên đề t gần bậc lv nhất, ưu tiên câu chưa gặp */
const chonCau=(t,lv,o={})=>{const tranh=new Set(o.tranh||[]);const toan=TP[t][0]==='toan';
 let ds=KHO.filter(x=>x.t===t&&!(x.xep&&o.khongXep)&&(toan||!!x.de===!!o.thu));if(!ds.length)ds=KHO.filter(x=>x.t===t);
 if(toan)ds=ds.concat(G.filter(g=>g.t===t));
 let c=ds.filter(x=>!tranh.has(x.id));if(!c.length)c=ds;if(!c.length)return null;
 const mark=x=>Math.abs(x.lv-lv)*1.6+(x.lv>lv?.1:0)+(x.f?(S.seen[x.id]||0)*.35:(S.seen[x.id]||0)*6)+Math.random()*.6;
 const b=c.map(x=>[mark(x),x]).sort((p,q)=>p[0]-q[0])[0][1];return b.f?sinh(b):chuanTN(b)};
const chonDoc=(t,lv,tranh=[])=>{const c=DOC.filter(d=>d.t===t&&!tranh.includes(d.id));if(!c.length)return null;return c.map(d=>[Math.abs(d.lv-lv)*1.2+(S.seen[d.q[0].id]||0)*8+Math.random()*.5,d]).sort((a,b)=>a[0]-b[0])[0][1]};
/* ===== Chấm ===== */
const docSo=s=>{s=String(s).trim().replace(/−|–/g,'-').replace(/\s+/g,'').replace(/(cm|km|m|kg|°|%|π|giờ|giây|độ|đồng)+[²³]?$/i,'').replace(',','.');const m=s.match(/^([+-]?\d+(?:\.\d+)?)(?:\/([+-]?\d+(?:\.\d+)?))?$/);if(!m)return null;const v=+m[1]/(m[2]?+m[2]:1);return Number.isFinite(v)?{v,le:(s.split('.')[1]||'').length,ps:!!m[2]}:null};
const cham=(q,v)=>{if(q.kind==='tn')return v===q.dung;if(q.kind==='xep')return chamXep(q,v);return q.a.every((a,i)=>{const x=docSo(v[i]);if(!x)return false;const d=Math.abs(x.v-a);if(d<=(q.tol||1e-6))return true;const tron4=Math.abs(a*1000-Math.round(a*1000))>1e-6;return tron4&&!x.ps&&x.le>=2&&d<=.5*10**-x.le+1e-9})};
const dapAn=q=>q.kind==='tn'?q.dung:q.kind==='xep'?q.b.map((b,i)=>`(${i+1}) ${b}`).join('\n'):q.a.map((a,i)=>{let t=F(a);if(Math.abs(a*1000-Math.round(a*1000))>1e-6)for(let m=2;m<=2000;m++)if(Math.abs(a*m-Math.round(a*m))<1e-9){t=fr(Math.round(a*m),m);break}return(q.lb?q.lb[i]+' ':'')+t}).join(';  ')+(q.u?' '+q.u:'');
const nguongDoan=q=>q.kind==='xep'?6000:q.kind==='so'?2500+q.q.length*12:Math.min(9000,1300+(q.q.length+q.op.join('').length)*11);
/* ===== Tự đánh giá, lên xuống bậc ===== */
const trungVi=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[a.length>>1]:0};
/* thời gian nghĩ thật: tới lần chọn cuối, không tính lúc chờ nút Câu tiếp mở */
const nghi1=r=>r.chon??(r.ms>=15000?r.ms-15000:r.ms);
const tocDo=sub=>{const a=[];for(let i=S.ses.length-1;i>=0&&a.length<60;i--)for(const r of S.ses[i].ans)if(r.ok&&!r.doan&&!r.xep&&TP[r.t][0]===sub&&!r.doc)a.push(nghi1(r));return a.length>=12?Math.max(trungVi(a)*3,sub==='toan'?18e4:6e4):Infinity};
const ghiDiem=(r,sid)=>{const T=S.tp[r.t];T.last=Date.now();let d=r.ok?1:0;if(r.ok&&(r.xem||nghi1(r)>r.cham))d=.5;if(r.ok?r.lv>=T.lv:r.lv<=T.lv)T.h.push({d,s:sid,lv:r.lv});if(T.h.length>30)T.h.splice(0,T.h.length-30)};
const xetBac=()=>{const ra=[];for(const[k,T]of Object.entries(S.tp)){const w=T.h.slice(-10),n=w.length;if(n<6)continue;const s=w.reduce((a,x)=>a+x.d,0),bu=new Set(w.map(x=>x.s)).size,vi=`đúng ${F(s,1)}/${n} qua ${bu} buổi`;
 if(n>=10&&s/n>=.8&&bu>=2){if(T.lv<4){ra.push({t:k,tu:T.lv,den:T.lv+1,vi});T.lv++;T.dinh=Math.max(T.dinh||0,T.lv);T.h=[]}else if(!T.ms){T.ms={st:0,due:congNgay(Date.now(),3)};ra.push({t:k,tu:4,den:4,vi:'vững ở bậc khó ('+vi+'), chuyển sang ôn thưa'})}}
 else if(s/n<.5){if(T.lv>1){ra.push({t:k,tu:T.lv,den:T.lv-1,vi});T.lv--;T.h=[]}T.ms=null;T.tom=1}}return ra};
const HEN=[3,7,21];
const soSai=(q,ok,moiSai)=>{if(q.p)return;const i=S.wrong.findIndex(w=>w.id===q.id);if(i<0){if(!ok&&moiSai)S.wrong.push({id:q.id,t:q.t,lv:q.lv,st:0,due:congNgay(Date.now(),HEN[0]),n:1});return}const w=S.wrong[i];if(ok){if(w.due>Date.now())return;w.st++;if(w.st>=HEN.length)S.wrong.splice(i,1);else w.due=congNgay(Date.now(),HEN[w.st])}else{w.st=0;w.n++;w.due=congNgay(Date.now(),HEN[0])}};
/* ===== Kế hoạch tuần ===== */
const TENB={dauvao:'Kiểm tra đầu vào',bai:'Bài hôm nay',viet:'Viết ra giấy',thu:'Thử thách cuối tuần',thithu:'Thi thử'};
const xongTuan=(t=Date.now())=>S.ses.filter(s=>s.done&&!s.them&&dauTuan(s.start)===dauTuan(t));
const khoa=s=>s.kind==='viet'?'viet':s.kind==='thu'?'thu':s.sub;
const nhiemVu=()=>{const x=xongTuan(),dem=k=>x.filter(s=>khoa(s)===k).length,q=S.cfg.quota,ra=[];
 for(const s of['toan','anh','van'])if(dem(s)<q[s])ra.push(S.test[s]?{kind:'bai',sub:s}:{kind:'dauvao',sub:s});
 if(dem('viet')<q.viet&&S.test.van)ra.push({kind:'viet',sub:'van'});
 const du=S.test.toan&&S.test.anh&&S.test.van,cuoi=[0,6].includes(new Date().getDay());
 if(dem('thu')<q.thu&&du&&(cuoi||!ra.length))ra.push({kind:'thu',sub:'tong'});return ra};
const tongTuan=()=>Object.values(S.cfg.quota).reduce((a,b)=>a+b,0);
const moC=s=>Object.keys(TP).filter(k=>TP[k][0]===s&&S.cfg.on[k]);
/* ===== Soạn buổi học: mỗi buổi gồm nhiều phần, mỗi phần đề là một lượt làm rồi nộp ===== */
const tuanDau=(t=Date.now())=>t<S.bat+7*NG;
const soCau=k=>Math.max(1,Math.round(S.cfg.so[k]*(tuanDau()?.75:1)));
const phutBuoi=()=>tuanDau()?S.cfg.show1:S.cfg.show;
const cauMoi=(q,mode)=>({...q,mode,v:null,vt:-1,khoa:S.cfg.khoa*1000,ms:0,doi:[]});
const luot=ds=>({ds,i:0});
const soanDe=(sub,n,o={})=>{const now=Date.now(),ds=[],da=new Set(o.tranh||[]);const them=(q,m)=>{if(q&&!da.has(q.id)){da.add(q.id);ds.push(cauMoi(q,m));return 1}return 0};
 let k=Math.max(1,Math.floor(n*.2));for(const w of tron(S.wrong.filter(w=>TP[w.t][0]===sub&&w.due<=now&&S.cfg.on[w.t]))){if(k<=0)break;k-=them(layTheoId(w.id),'câu từng sai')}
 if(n>=12){let c=0;for(const t of moC(sub)){const m=S.tp[t].ms;if(!m||m.due>now||/_doc$/.test(t)||c>=2)continue;c++;for(let i=0;i<2;i++)them(chonCau(t,4,{tranh:[...da]}),'ôn lại')}}
 const dt=sub==='anh'?'a_doc':sub==='van'?'v_doc':null,bai=[];if(dt&&S.cfg.on[dt])for(let i=0,c=o.doc??(n>=30?2:n>=15&&sub==='van'?2:0);i<c;i++){const d=chonDoc(dt,S.tp[dt].lv,bai.map(x=>x.id));if(d)bai.push(d)}
 const con=n-ds.length-bai.reduce((s,d)=>s+d.q.length,0);
 const c=moC(sub).filter(t=>t!==dt).map(t=>{const T=S.tp[t],ngh=T.last?Math.min(10,(now-T.last)/NG):6;return[(4-T.lv)*.9+ngh*.25+(T.h.length>0&&T.h.length<8?1.2:0)-(T.ms?4:0)+Math.random()*.7,t]}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 const ts=c.slice(0,sub==='toan'?(n>=11?3:2):sub==='anh'?(n>=30?7:4):3);for(let i=0;i<con&&ts.length;i++){const t=ts[i%ts.length],lv=Math.min(4,S.tp[t].lv+(Math.random()<.2?1:0));const q=chonCau(t,lv,{tranh:[...da],khongXep:ds.filter(x=>x.kind==='xep').length>=2});them(q,'bài chính')}
 let ra=tron(ds);if(o.met){const k=Math.ceil(ra.length/3);ra.sort((a,b)=>a.lv-b.lv);ra=[...ra.slice(0,k),...tron(ra.slice(k))]}for(const d of bai)d.q.forEach((q,i)=>ra.push({...cauMoi(chuanTN(q),'đọc hiểu'),doc:1,so:`${i+1}/${d.q.length}`}));return ra};
const taoBuoi=(kind,sub,them)=>{const b={id:'b'+Date.now().toString(36),no:S.ses.length+1,kind,sub,them:!!them,start:Date.now(),end:0,act:0,away:[],idle:[],nghi:0,ans:[],bo:[],chg:[],done:false};const dem=k=>S.ses.filter(s=>s.kind===k&&s.done).length,P=[];
 const de=(sub,k,ten)=>P.push({k:'de',sub,ten,pha:'lam',L:null,n:k});
 if(kind==='dauvao'){const ts=tron(moC(sub).filter(t=>!/_doc$/.test(t)));P.push({k:'do',sub,pha:'lam',r:0,ts:ts.map(t=>({t,r:[]})),L:null})}
 else if(kind==='thu'){const xep=(s,lvs)=>{const ts=tron(moC(s).filter(t=>!/_doc$/.test(t))),da=[];return lvs.map((lv,i)=>{const q=chonCau(ts[i%ts.length],lv,{thu:1,tranh:da,khongXep:1});da.push(q.id);return cauMoi(q,'thử thách')})};
  P.push({k:'de',sub:'tong',ten:'Thử thách',thu:1,pha:'lam',L:luot([...xep('toan',[2,2,2,3,3,3,4,4]),...xep('anh',[2,2,2,3,3,3,4,4]),...xep('van',[2,2,3,4])])},{k:'nghi'},{k:'tay',loai:'toan',g:TOAN_GIAY[dem('thu')%TOAN_GIAY.length].id,toi:5})}
 else if(kind==='thithu'){if(sub==='anh')P.push({k:'de',sub,ten:'Thi thử Tiếng Anh',thi:1,phut:60,pha:'lam',L:luot(deThiAnh())});else{const D=sub==='toan'?DETHI_TOAN:DETHI_VAN,k=S.ses.filter(s=>s.kind==='thithu'&&s.sub===sub&&s.done).length;P.push({k:'tay',loai:'thi-'+sub,g:D[k%D.length].id,toi:45})}}
 else if(kind==='viet')P.push({k:'tay',loai:'bai',g:VAN_BAI[dem('viet')%VAN_BAI.length].id,toi:15});
 else if(sub==='toan'){de('toan','toan','Toán');P.push({k:'nghi'});de('anh','phuAnh','Tiếng Anh ngắn')}
 else if(sub==='anh'){de('anh','anh','Tiếng Anh');P.push({k:'nghi'});de('toan','phuToan','Toán ngắn')}
 else{de('van','van','Ngữ văn');P.push({k:'nghi'},{k:'tay',loai:'doan',g:VAN_DOAN[S.ses.filter(s=>s.kind==='bai'&&s.sub==='van').length%VAN_DOAN.length].id,toi:4});de('anh','vanAnh','Tiếng Anh ngắn')}
 b.e={phan:P,pi:0};return b};
/* Đề thi thử Tiếng Anh: 40 câu, đúng số câu từng dạng của đề Hà Nội */
const DANGTHI={bien:/^(Biển|Thông báo|Tin nhắn)/,sap:/^Sắp xếp/,hoan:/^Chọn câu phù hợp/,gan:/nghĩa gần nhất/,goi:/viết đúng từ/};
const deThiAnh=()=>{const ra=[],da=new Set(),con=(t,re,n,lv=[2,3,4])=>{const c=tron(KHO.filter(x=>x.t===t&&!da.has(x.id)&&(re?re.test(x.q):t==='a_gt'?!DANGTHI.bien.test(x.q):true))).sort((a,b)=>(S.seen[a.id]||0)-(S.seen[b.id]||0));for(let i=0;i<n;i++){const j=c.findIndex(x=>x.lv===lv[i%lv.length]),x=c.splice(j<0?0:j,1)[0];if(x){da.add(x.id);ra.push(cauMoi(chuanTN(x),'thi thử'))}}},
 bai=(loc,n)=>{const d=tron(DOC.filter(x=>x.t==='a_doc'&&loc(x)&&x.q.length>=n)).sort((a,b)=>(S.seen[a.q[0].id]||0)-(S.seen[b.q[0].id]||0))[0];d.q.slice(0,n).forEach((q,i)=>ra.push({...cauMoi(chuanTN(q),'thi thử'),doc:1,so:`${i+1}/${n}`}))};
 con('a_am',/phát âm/,2);con('a_am',/trọng âm/,2);con('a_thi',0,2);con('a_cau',0,1,[3]);con('a_vf',0,2);con('a_tv',0,2,[3,4]);con('a_gt',0,1);con('a_gt',DANGTHI.bien,2);bai(d=>/^tb/.test(d.id),4);con('a_viet',DANGTHI.sap,1,[3]);con('a_viet',DANGTHI.hoan,1,[3]);bai(d=>/^dt/.test(d.id),6);bai(d=>/^dh/.test(d.id),6);bai(d=>/^ch/.test(d.id),4);con('a_viet',DANGTHI.gan,2);con('a_viet',DANGTHI.goi,2);return ra};
/* Đo sức: mỗi lượt mỗi phần một câu, nộp xong mới chọn độ khó lượt sau */
const luotDo=(p,b)=>{const da=b.ans.map(a=>a.id);if(p.r<3)return luot(p.ts.map(T=>cauMoi(chonCau(T.t,bacTest(T.r),{tranh:da,khongXep:1}),'đầu vào')));const dt=p.sub==='anh'?'a_doc':p.sub==='van'?'v_doc':null;if(p.r===3&&dt){const d=chonDoc(dt,2);if(d)return luot(d.q.map((q,i)=>({...cauMoi(chuanTN(q),'đầu vào'),doc:1,so:`${i+1}/${d.q.length}`})))}return null};
/* Lượt gỡ: cùng dạng vừa sai, đề khác */
const soanGo=(sai,b,toi)=>{const co=new Set(),da=b.ans.map(a=>a.id),ra=[];for(const x of sai){if(x.p||x.kind==='xep')continue;const ten=cachGiai(x).ten,k=x.t+ten;if(co.has(k)||ra.length>=toi)continue;co.add(k);const g=G.find(y=>y.id===x.id);let q;if(g)q=sinh(g);else{const c=KHO.filter(y=>y.t===x.t&&!y.xep&&!y.de&&!da.includes(y.id)&&!ra.some(z=>z.id===y.id)&&cachGiai({...y,dung:y.op[0]}).ten===ten).sort((p,q)=>(S.seen[p.id]||0)-(S.seen[q.id]||0)||Math.abs(p.lv-x.lv)-Math.abs(q.lv-x.lv))[0];q=c?chuanTN(c):chonCau(x.t,x.lv,{khongXep:1,tranh:[...da,...ra.map(z=>z.id)]})}if(q)ra.push(cauMoi(q,'gỡ lại'))}return ra};
const bacTest=r=>{const o=r.map(x=>x.ok);if(!o.length)return 2;if(o.length===1)return o[0]?3:1;return o[0]?(o[1]?4:3):(o[1]?2:1)};
const ketTest=r=>{const[a,b,c]=r.map(x=>x.ok);return a?(b?(c?4:3):(c?3:2)):(b?(c?2:1):1)};
const traLoiChu=x=>x.v===null?'(bỏ trống)':x.v==='(chịu)'?'(chịu)':x.kind==='xep'?'thứ tự '+x.v.map(i=>i+1).join(' – '):phang([].concat(x.v).join('; '));
/* Nộp một lượt: chấm hết, ghi nhật ký, trả về câu sai để chữa. het = hết giờ thì câu trống không tính */
const nopLuot=(b,L,o={})=>{const tu=b.ans.length,sai=[],on={};let day=0,vt=-1,c=0;
 for(const x of L.ds){if(x.v===null&&o.het){b.bo.push({id:x.id,at:Date.now(),vi:'hết giờ'});continue}
  const co=x.v!==null&&x.v!=='(chịu)',ok=co&&cham(x,x.v);if(x.kind==='tn'&&co){day=x.vt>=0&&x.vt===vt?day+1:1;vt=x.vt}else{day=0;vt=-1}
  const r={at:x.at||Date.now(),id:x.id,t:x.t,lv:x.lv,m:x.mode,q:phang(x.q).slice(0,260),a:traLoiChu(x),dung:phang(dapAn(x)),ok,ms:Math.round(x.ms)};if(x.msc!=null)r.chon=Math.round(x.msc);if(x.kind==='xep')r.xep=1;
  if(co&&!ok){const l=x.kind==='so'?doanLoi(x,[].concat(x.v)):'';if(l)r.loi=l;if((x.msc!=null&&x.msc<nguongDoan(x))||(x.kind==='tn'&&day>=6))r.doan=1}
  if(!co)r.ld=x.v===null?'Bỏ trống':'Không biết cách làm';if(x.xem)r.xem=1;if(x.doc)r.doc=1;if(x.sr)r.sr=1;
  if(x.doi.length>1&&x.kind!=='xep'){r.doi=x.doi.slice(-6).map(v=>x.kind==='xep'&&Array.isArray(v)?v.map(i=>i+1).join('–'):phang([].concat(v).join('; ')));const d0=x.doi[0]!=='(chịu)'&&cham(x,x.doi[0]);r.dk=d0===ok?(ok?'':'sai sang sai'):ok?'sai sang đúng':'đúng sang sai'}
  S.seen[x.id]=(S.seen[x.id]||0)+1;const ng=x.doc||x.kind==='xep'?Infinity:tocDo(TP[x.t][0]);r.cham=ng===Infinity?1e12:ng;
  if(b.kind==='dauvao'){if(!ok)soSai(x,false,true)}else{soSai(x,ok,true);if(x.mode==='ôn lại')(on[x.t]??=[]).push(ok);else ghiDiem(r,b.id)}
  if(nghi1(r)>ng)r.lau=1;delete r.cham;if(o.phu)r.phu=1;b.ans.push(r);if(!ok)sai.push({i:b.ans.length-1,id:x.id,t:x.t,lv:x.lv,q:x.q,s:x.s,d:dapAn(x),dung:x.dung,ten:x.ten,p:x.p,kind:x.kind,hinh:x.hinh,b:x.b});
  c=ok?c+1:0;if(c>S.rec.chuoi&&b.kind!=='dauvao')S.rec.chuoi=c}
 for(const[t,a]of Object.entries(on)){const T=S.tp[t];if(!T.ms)continue;if(a.every(Boolean)){T.ms.st=Math.min(2,T.ms.st+1);T.ms.due=congNgay(Date.now(),HEN[T.ms.st])}else{T.ms=null;T.h=[];b.chg.push({t,tu:4,den:4,vi:'ôn lại bị sai, đưa trở lại lịch học'})}}
 const tong=b.ans.length-tu;return{dung:tong-sai.length,tong,sai}};
const ketDo=(b,p)=>{for(const T of p.ts){if(!T.r.length)continue;const lv=ketTest(T.r),t=S.tp[T.t];t.lv=t.tested=t.goc=lv;t.last=Date.now();if(lv===1)t.tom=1;b.chg.push({t:T.t,tu:0,den:lv,vi:`đầu vào: đúng ${T.r.filter(x=>x.ok).length}/${T.r.length} câu`})}
 if(p.dr?.length){const t=p.sub==='anh'?'a_doc':'v_doc',n=p.dr.filter(Boolean).length,k=n/p.dr.length,lv=k>=.8?3:k>=.5?2:1,T=S.tp[t];T.lv=T.tested=T.goc=lv;T.last=Date.now();b.chg.push({t,tu:0,den:lv,vi:`đầu vào: đúng ${n}/${p.dr.length} câu`})}S.test[b.sub]=Date.now()};
const ketBuoi=(b,vi)=>{b.end=Date.now();b.done=true;b.vi=vi;if(b.kind!=='dauvao')b.chg.push(...xetBac());for(const k of moC('toan').concat(moC('anh'),moC('van')))if(S.tp[k].goc==null&&S.tp[k].last)S.tp[k].goc=S.tp[k].lv;delete b.e;S.ses.push(b);S.cur=null;luu()};
/* ===== Phần thưởng: 4 điều kiện, tính từ ngày bắt đầu, 4 tuần + 2 tuần gia hạn ===== */
const buaB=b=>b.ans.length>=8&&b.ans.filter(a=>a.doan).length/b.ans.length>=.25;
const hopLe=b=>b.done&&!b.them&&!buaB(b)&&(b.kind!=='viet'||!!b.duyet);
const thuong=(t=Date.now())=>{const M=S.cfg.moc,het4=congNgay(S.bat,28),het=congNgay(S.bat,42),x=S.ses.filter(b=>b.start>=S.bat&&b.start<het);const co=Object.keys(TP).filter(k=>S.cfg.on[k]&&S.tp[k].goc!=null);
 const thu=x.filter(b=>b.kind==='thu'&&b.done&&!buaB(b)&&b.diem>=M.thu).length,len=co.filter(k=>Math.max(S.tp[k].dinh||0,S.tp[k].lv)>S.tp[k].goc).length,hong=co.filter(k=>S.tp[k].lv===1).length,buoi=x.filter(hopLe).length,cho=x.filter(b=>b.kind==='viet'&&b.done&&!b.duyet).length;
 const du3=!!(S.test.toan&&S.test.anh&&S.test.van),cac=[{k:'thu',ten:`Thử thách từ ${M.thu}/20 trở lên`,co:thu,can:M.lan,dv:'lần',dat:thu>=M.lan},{k:'len',ten:'Số phần lên bậc',co:len,can:M.len,dv:'phần',dat:len>=M.len},{k:'hong',ten:`Phần còn 1 vạch, tối đa ${M.hong}`,co:hong,can:M.hong,dv:'phần',nguoc:1,dat:du3&&hong<=M.hong},{k:'buoi',ten:'Buổi học tử tế',co:buoi,can:M.buoi,dv:'buổi',dat:buoi>=M.buoi}];
 return{cac,du:cac.every(c=>c.dat),tuan:t<S.bat?0:Math.floor((dauNgay(t)-S.bat)/(7*NG)+.01)+1,het4,het,cho,qua:t>=het}};
/* ===== Tóm tắt cho người lớn ===== */
const XEP=k=>{const T=S.tp[k];if(!S.cfg.on[k])return'Chưa mở';if(!T.tested&&!T.last&&T.goc==null)return'Chưa kiểm tra';return T.lv>=3?'Vững':T.lv===2?'Tạm':'Hổng'};
const ngheo=b=>{const doan=b.ans.filter(a=>a.doan).length,ra=b.away.reduce((s,x)=>s+x.ms,0),im=b.idle.reduce((s,x)=>s+x.ms,0);return{doan,ra,rn:b.away.length,im,in:b.idle.length}};
const chuaTB=b=>{const c=b.ans.filter(a=>a.chua);return c.length?`, xem chữa bài trung bình ${Math.round(c.reduce((s,a)=>s+a.chua,0)/c.length/1000)} giây/câu`:''};
const canhBao=()=>{const o=[],t=Date.now(),g=S.ses.filter(s=>t-s.start<7*NG);const tong=g.reduce((a,b)=>{const n=ngheo(b);a.d+=n.doan;a.r+=n.rn;a.ms+=n.ra;a.i+=n.im;return a},{d:0,r:0,ms:0,i:0});
 if(tong.d>=4)o.push(`7 ngày qua có ${tong.d} câu sai mà trả lời quá nhanh, có thể chưa đọc hết đề.`);if(tong.r>=3)o.push(`7 ngày qua rời màn hình học ${tong.r} lần, tổng ${doi(tong.ms)}.`);if(tong.i>=6e5)o.push(`7 ngày qua ngồi không thao tác tổng ${doi(tong.i)}.`);
 const dx=g.flatMap(s=>s.ans).filter(a=>a.dk==='đúng sang sai').length;if(dx>=3)o.push(`7 ngày qua có ${dx} câu đang đúng lại sửa thành sai.`);const sr=g.flatMap(s=>s.ans).filter(a=>a.sr).length;if(sr)o.push(`7 ngày qua có ${sr} câu sửa đáp án sau khi rời màn hình.`);const cho=S.ses.filter(b=>b.kind==='viet'&&b.done&&!b.duyet).length;if(cho)o.push(`Có ${cho} bài viết tay chờ bố mẹ xem và bấm duyệt trong Nhật ký.`);if(S.ses.length&&t-S.ses.at(-1).start>3*NG)o.push(`Đã ${Math.floor((t-S.ses.at(-1).start)/NG)} ngày chưa học buổi nào.`);
 for(const s of Object.keys(SUB)){const h=Object.keys(TP).filter(k=>TP[k][0]===s&&XEP(k)==='Hổng').map(k=>TP[k][1].toLowerCase());if(h.length)o.push(`${SUB[s]} đang hổng: ${h.join('; ')}. Phần mềm sẽ ưu tiên mấy phần này.`)}return o};
const tomTat=()=>{const l=['TÓM TẮT ÔN THI VÀO 10, xuất '+vnNgay(Date.now())+' '+gio(Date.now()),''];const t=Date.now();
 l.push('Buổi đã học: '+S.ses.length+' (7 ngày qua: '+S.ses.filter(s=>t-s.start<7*NG).length+'/'+tongTuan()+')');
 for(const s of Object.keys(SUB))l.push('',SUB[s]+':',...Object.keys(TP).filter(k=>TP[k][0]===s).map(k=>`- ${TP[k][1]}: ${XEP(k)}`+(S.cfg.on[k]?`, bậc ${BAC[S.tp[k].lv]}`:'')));
 l.push('','Các buổi gần đây:');for(const b of S.ses.slice(-14)){const n=ngheo(b);l.push(`- ${vnNgay(b.start)} ${gio(b.start)} ${TENB[b.kind]} ${SUB[b.sub]||''}: ${phut(b.act)} phút, đúng ${b.ans.filter(a=>a.ok).length}/${b.ans.length}${chuaTB(b)}, rời màn hình ${n.rn} lần, nghi đoán nhanh ${n.doan}${b.diem!=null?`, thử thách ${b.diem}/20`:''}${b.diemthi!=null?`, thi thử ${F(b.diemthi,2)} điểm`:''}${b.tam&&b.tam!=='thuong'?`, đầu buổi báo ${b.tam==='met'?'hơi mệt':'sung sức'}`:''}${b.giay?.length?`, bài viết tay ${b.giay.map(g=>phut(g.ms)+' phút').join(' + ')}`:''}`+(b.done?'':' (bỏ dở)'));b.chg.filter(c=>c.tu).forEach(c=>l.push(`    ${TP[c.t][1]}: ${c.tu===c.den?'':BAC[c.tu]+' sang '+BAC[c.den]+', '}${c.vi}`))}
 const tg=thuong();l.push('',`Phần thưởng ${S.cfg.reward} (tính từ ${vnNgay(S.bat)}):`,...tg.cac.map(c=>`- ${c.ten}: ${c.co}${c.nguoc?'':'/'+c.can}${c.dat?' (đạt)':''}`));const cb=canhBao();if(cb.length)l.push('','Cần chú ý:',...cb.map(x=>'- '+x));return l.join('\n')};
