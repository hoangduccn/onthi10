/* ===== Kỹ năng nhỏ =====
   Mỗi phần (TP trong may.js) chia thành các kỹ năng đúng với từng bài trên lớp. Bậc khó dễ vẫn tính theo phần;
   còn "đã học trên lớp chưa" và "tự làm được chưa" theo dõi riêng từng kỹ năng.
   [phần, tên hiện ra, học kỳ, cách nhận ra câu thuộc kỹ năng: biểu thức thử với "mã|tên dạng"]. Kỹ năng đầu mỗi phần là mặc định. */
const KN={
c_tinh:['can','Tính căn, điều kiện xác định',1],c_rg:['can','Rút gọn căn số, trục căn thức',1,/^(can2[abdeh]|can3c)\|/],c_pt:['can','Phương trình chứa căn',1,/^can2[cfg]\|/],c_bt:['can','Rút gọn biểu thức chứa căn của x',1,/^(can1c|can3[abefg]|can4[bd])\|/],c_cuc:['can','Giá trị lớn nhất, nhỏ nhất có căn',1,/^(can3d|can4[ac])\|/],
h_giai:['he','Giải hệ phương trình',1],h_mo:['he','Hệ đặt ẩn phụ, hệ có tham số',1,/^(he3[abc]|he4)/],
b_bpt:['bpt','Bất phương trình bậc nhất',1],b_pt:['bpt','Phương trình tích, phương trình chứa ẩn ở mẫu',1,/^bpt2[bcde]\|/],b_min:['bpt','Bài toán tối ưu',1,/^bpt4/],
t_gia:['thucte','Lập hệ: số lượng, giá tiền, phần trăm',1],t_cd:['thucte','Lập hệ: chuyển động',1,/^(tt2a|tt2d|tt3e|tt4[ab])\|/],t_ns:['thucte','Lập hệ: năng suất, làm chung',1,/^(tt2b|tt2i|tt3a|tt3d)\|/],
l_ti:['lg','Tỉ số lượng giác của góc nhọn',1],l_do:['lg','Giải tam giác vuông, bài đo đạc',1,/^(lg[234]|cm1[12])/],
o_day:['tron','Đường tròn, dây cung, vị trí tương đối',1],o_tt:['tron','Tiếp tuyến',1,/^(tr1b|tr3[abe]|tr4a)\|/],o_cung:['tron','Độ dài cung, hình quạt, vành khuyên',1,/^(tr2[bcdef]|tr3[cf]|tr4c)\|/],o_cm:['tron','Trình bày bài chứng minh',1,/^cm\d/],
p_giai:['pt2','Giải phương trình bậc hai',2],p_vi:['pt2','Định lí Viète',2,/^(pt2[abce]|pt3[ab]|pt4[acde])\|/],p_lap:['pt2','Bài toán đưa về phương trình bậc hai',2,/^(pt3[defg]|pt4b)\|/],
s_do:['hamso','Đồ thị hàm số y = ax²',2],s_dt:['hamso','Parabol và đường thẳng',2,/^(hs2[ac]|hs3[cd]|hs4)/],
g_goc:['gnt','Góc nội tiếp',2],g_tu:['gnt','Tứ giác nội tiếp',2,/^(gnt1b|gnt2[ade]|gnt4b)\|/],g_deu:['gnt','Đa giác đều, đường tròn ngoại tiếp, nội tiếp',2,/^(gnt2c|gnt3[bcd]|gnt4a)\|/],
k_tn:['khoi','Hình trụ, hình nón',2],k_cau:['khoi','Hình cầu, hình ghép',2,/^(kh2[bf]|kh3[ac]|kh4)/],
x_ts:['tk','Bảng tần số, tần số tương đối',2],x_xs:['tk','Xác suất',2,/^(tk2[ab]|tk3[b-g]|tk4[ab])\|/],
am_pa:['a_am','Phát âm',1],am_ta:['a_am','Trọng âm',1,/trọng âm/],
thi_co:['a_thi','Các thì hiện tại, quá khứ, tương lai',1],thi_ht:['a_thi','Hiện tại hoàn thành',1,/hoàn thành/],thi_tg:['a_thi','Mệnh đề thời gian',1,/Mệnh đề thời gian/],
cau_dk:['a_cau','Câu điều kiện',1],cau_ss:['a_cau','So sánh, so sánh kép',1,/\|(Câu so sánh|So sánh kép)/],cau_uoc:['a_cau','Câu ước với wish',1,/Câu ước với/],cau_noi:['a_cau','Từ nối: although, because, despite',1,/Nối câu:/],
vf_to:['a_vf','to V hay V-ing',1,/to V hay/],vf_gt:['a_vf','Giới từ, cụm động từ',1],vf_bd:['a_vf','Câu bị động',1,/bị động|^sa_pv/],
...Object.fromEntries(Object.entries(UNIT).map(([u,[ten]])=>['tv_'+u,['a_tv',`Từ vựng Unit ${u.slice(1)}: ${ten}`,+u.slice(1)>6?2:1,new RegExp('^'+u+'[a-d]\\|')]])),
tv_ch:['a_tv','Từ vựng tổng hợp',1],tv_loai:['a_tv','Cấu tạo từ, chọn loại từ',1,/loại từ/],tv_dn:['a_tv','Từ gần nghĩa, trái nghĩa',1,/gần nghĩa, trái nghĩa/],
gt_gt:['a_gt','Tình huống giao tiếp',1],gt_bien:['a_gt','Biển báo, thông báo ngắn',1,/biển báo/],
vl_lai:['a_viet','Viết lại câu, viết từ gợi ý',1],vl_loi:['a_viet','Tìm lỗi sai',1,/Tìm lỗi|^sa_loi/],vl_sap:['a_viet','Sắp xếp câu, hoàn thành đoạn',1,/Sắp xếp|hoàn thành đoạn/],
dh_hoi:['a_doc','Đọc hiểu trả lời câu hỏi',1],dh_dien:['a_doc','Điền từ vào đoạn văn',1,/\|(Điền từ|Thông báo|Quảng cáo)/],dh_chen:['a_doc','Chèn câu vào đoạn văn',1,/\|Chèn câu/],
hk_tt:['a_hk2','Câu tường thuật',2],hk_qh:['a_hk2','Mệnh đề quan hệ',2,/Mệnh đề quan hệ/],
vt_tu:['v_tv','Nghĩa từ, từ Hán Việt, chính tả',1],vt_cau:['v_tv','Câu ghép, thành phần câu, cách dẫn',1,/cấu tạo câu/],
v_tu:['v_tt','Biện pháp tu từ',1],v_lap:['v_viet','Luận điểm, lí lẽ, dẫn chứng',1],
vd_truyen:['v_doc','Đọc truyện',1],vd_tho:['v_doc','Đọc thơ',1,/\|(Ca dao|Thơ|Truyện Kiều|Chinh phụ|Qua Đèo|Câu cá|Bánh trôi|Bạn đến|Thương vợ|Tự tình)/],vd_nl:['v_doc','Đọc văn bản nghị luận',1,/\|Nghị luận/],vd_tin:['v_doc','Đọc văn bản thông tin',1,/\|Văn bản thông tin/]};
const KN_T={};for(const[k,v]of Object.entries(KN))(KN_T[v[0]]??=[]).push(k);
const KN_MAC={};for(const t in KN_T)KN_MAC[t]=KN_T[t].find(k=>!KN[k][3]);
const knNho={};
/* x: câu hỏi (có id, t, q, s) hoặc dạng tự sinh. Bài đọc nhận theo tên bài */
const knOf=x=>{const goc=x.ten?x.id.slice(0,x.id.lastIndexOf('.')):x.id;if(knNho[goc])return knNho[goc];const ds=KN_T[x.t];if(!ds)return null;let ten=x.ten||'';if(!ten&&/^[av]/.test(x.t)){const g=G.find(y=>y.id===x.id),c=x.cg||g?.cg;ten=Array.isArray(c)?c[0]:c||cachGiai({q:'',s:'',...x,dung:x.dung||x.op?.[0]}).ten}
 const s=goc+'|'+ten;return knNho[goc]=ds.find(k=>KN[k][3]?.test(s))||KN_MAC[x.t]};
/* kỹ năng của từng ý trong đề thi Toán do máy ra */
const KN_DE={tk:'x_ts',xs:'x_xs',bt:'c_bt',vi:'p_vi',tu:'b_min',kg:'k_tn'};
const knY=(mau,y)=>{const[k,id]=mau.split('.');if(k==='tt1'||k==='tt2')return id==='chuyendong'||id==='canuoc'?'t_cd':/lamchung|vuotmuc|kehoach/.test(id)?'t_ns':'t_gia';if(k==='kg')return/cocbi|bonnuoc/.test(id)?'k_cau':'k_tn';if(k==='hp')return y.t==='gnt'?(id==='tiepTuyenA'&&/SE/.test(y.q)?'g_tu':'g_goc'):y.t==='lg'?'l_do':/tiếp tuyến của/.test(y.q)?'o_tt':'o_cm';return KN_DE[k]};
/* ----- Tiến độ trên lớp: Chưa rõ, Chưa học, Đang học, Đã học -----
   g = 1: chưa xác nhận nhưng tạm giao bài vì bản cũ hoặc phân phối chương trình cho là đã học. */
const MUCLOP={ro:'Chưa rõ',chua:'Chưa học',dang:'Đang học',da:'Đã học'};
const hocMoi=on=>Object.fromEntries(Object.entries(KN).map(([k,[t,,hk]])=>[k,!on[t]||(hk===2&&TP[t][2])?{m:'chua'}:{m:'ro',g:1}]));
const giao=k=>{const h=S.hoc?.[k];return!!h&&(h.m==='da'||h.m==='dang'||(h.m==='ro'&&!!h.g))};
const chacHoc=k=>/^(da|dang)$/.test(S.hoc?.[k]?.m||'');
/* phần còn mở khi có ít nhất một kỹ năng được giao */
const dongBoHoc=()=>{for(const t in KN_T)S.cfg.on[t]=KN_T[t].some(giao)};
/* Mỗi môn luôn phải còn ít nhất một phần để giao bài; đặt hết thành chưa học thì trả về null và giữ như cũ */
const datHoc=(k,m,ai)=>{const cu=S.hoc[k]?.m,truoc=S.hoc[k],mon=TP[KN[k][0]][0];S.hoc[k]={m,at:Date.now(),ai};dongBoHoc();if(!moC(mon).some(t=>!/_doc$/.test(t))){S.hoc[k]=truoc;dongBoHoc();return null}if(ai==='bo'||m!=='chua')S.baoHoc=(S.baoHoc||[]).filter(b=>b.k!==k);return cu!==m};
/* Con bấm "Chưa học". Kỹ năng chưa ai xác nhận: thôi giao, để cuối tuần hỏi lại. Đã xác nhận: vẫn giao, ghi lại cho bố mẹ xem */
const baoChuaHoc=k=>{const chac=chacHoc(k);S.baoHoc??=[];const cu=S.baoHoc.find(b=>b.k===k);if(cu){cu.n++;cu.at=Date.now()}else S.baoHoc.push({k,at:Date.now(),n:1,chac});if(!chac&&KN_T[KN[k][0]].some(x=>x!==k&&giao(x))){S.hoc[k]={m:'ro',at:Date.now(),ai:'con'};dongBoHoc()}return chac};
/* Câu cần hỏi khi rà bài trên lớp: chưa rõ, đang học và vài bài kế tiếp chưa học */
const canHoi=sub=>{const ds=Object.keys(KN).filter(k=>TP[KN[k][0]][0]===sub),ro=ds.filter(k=>S.hoc[k].m==='ro'),dang=ds.filter(k=>S.hoc[k].m==='dang'),chua=ds.filter(k=>S.hoc[k].m==='chua').slice(0,sub==='anh'?2:3);return[...ro,...dang,...chua]};
/* ----- Khả năng tự làm: tính từ các câu tự làm lần đầu, không gợi ý ----- */
const traLoiKN=()=>{const o={};for(const b of S.ses.concat(S.cur?[S.cur]:[]))for(const a of b.ans||[]){if(PHU.test(a.m)||a.trong||a.chuahoc||a.ngoai)continue;const k=a.k||knOf({id:a.id,t:a.t,q:a.q||'',s:'',ten:a.doc?(DOC.find(d=>d.id===a.id.slice(0,a.id.lastIndexOf('.')))?.ten||'?'):''});if(k)(o[k]??=[]).push(a)}return o};
const MUCLAM=['Chưa đủ dữ liệu','Cần hỗ trợ','Đang tiến bộ','Đã xác nhận'];
const mucLam=a=>{if(!a||a.length<4)return 0;const w=a.slice(-10),tu=x=>x.ok&&!x.xem&&!x.nhanh,d=w.filter(tu),tl=d.length/w.length;if(tl<.5)return 1;const kh=new Set(d.map(x=>x.id+'|'+(x.q||''))),ds=a.filter(tu);return w.length>=10&&kh.size>=8&&ds.at(-1).at-ds[0].at>=7*NG&&w.filter(x=>x.lv>=2).length>=6?3:2};
