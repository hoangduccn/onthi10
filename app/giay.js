/* ===== Bài làm ra giấy: nộp ảnh, chuẩn bị nội dung chấm, đọc kết quả dán vào =====
   Phần mềm không tự nối với ChatGPT. Bố mẹ chép nội dung sang, chấm xong thì dán khối kết quả về đây. */
const maMoi=loai=>{const c=loai==='van'?'V09':'T09',n=Math.max(0,...S.giay.filter(g=>g.ma.startsWith(c)).map(g=>+g.ma.slice(4)))+1;return c+'-'+String(n).padStart(3,'0')};
/* d: đề (id, t, q, s, y, barem, diem, pham, hinh, kn). nguon: thi, viet, doan, thu, lop */
const taoGiay=(loai,d,nguon,ses,o={})=>{const g={ma:maMoi(loai),loai,ten:d.t,de:d.q,giai:d.s||'',dan:d.y||[],barem:d.barem||[],bv:'V1',diem:d.diem||0,pham:d.pham||'',hinh:d.hinh||[],kn:d.kn||[],nguon,ses:ses?.id||'',at:Date.now(),lan:[{n:1,anh:[],kq:[]}],...(d.cu?{cu:1}:{}),...o};S.giay.push(g);return g};
const lanCuoi=g=>g.lan.at(-1),kqDuyet=l=>l.kq.filter(k=>k.duyet).at(-1);
/* chưa nộp, chờ chấm, đang chấm dở, đã chấm, trả lại */
const ttGiay=g=>{const l=lanCuoi(g);if(l.duyet)return'xong';if(l.tra)return'tra';return l.nop?'cho':'chua'};
const TTGIAY={chua:'Chưa nộp',cho:'Chờ bố mẹ',xong:'Đã chấm',tra:'Cần nộp lại'};
const giayCho=()=>S.giay.filter(g=>ttGiay(g)==='cho');
const nopGiay=g=>{const l=lanCuoi(g);l.nop=Date.now();delete l.tra;suKien('hoc',`Nộp bài giấy ${g.ma}, lần ${l.n}, ${l.anh.length} ảnh`)};
const lanMoi=g=>{const l={n:g.lan.length+1,anh:[],kq:[]};g.lan.push(l);return l};
/* ----- Nội dung chép sang ChatGPT ----- */
const baremChu=g=>g.barem.length?g.barem.map(b=>`${b.y} | ${F(b.d)} | ${b.nd}`).join('\n'):'CHƯA CÓ. Hãy đề xuất một thang điểm riêng để bố mẹ duyệt trước, chưa kết luận tổng điểm.';
const phamDaHoc=loai=>{const s=loai==='van'?'van':'toan',x=Object.keys(KN).filter(k=>TP[KN[k][0]][0]===s&&giao(k)).map(k=>KN[k][1]);return x.join('; ')};
const lenhCham=g=>{const l=lanCuoi(g),toan=g.loai!=='van',n=l.anh.length,loaiAnh={de:'đề bài',lam:'bài làm',nho:'ghi nhớ'};
 return[`Đóng vai giáo viên ${toan?'Toán':'Ngữ văn'} lớp 9 luyện thi vào 10 tại Hà Nội. Chấm bài viết tay mã ${g.ma}, lần nộp ${l.n}.`,
 `Phần đã học trên lớp: ${phamDaHoc(g.loai)}.`,
 n?`Có ${n} trang ảnh đính kèm, theo thứ tự: ${l.anh.map((a,i)=>`trang ${i+1} là ${loaiAnh[a.k||'lam']}`).join(', ')}.`:'Ảnh bài làm được đính kèm theo thứ tự trang.',
 '',`ĐỀ BÀI`,phang(g.de)||'Xem trong ảnh.','','THANG ĐIỂM (ý | điểm tối đa | nội dung)',baremChu(g),...(g.giai?['','LỜI GIẢI THAM KHẢO',phang(g.giai)]:[]),...(g.dan?.length?['','GỢI Ý Ý CHÍNH',...g.dan.map(x=>'- '+phang(x))]:[]),
 '','CÁCH LÀM',
 '1. Chép lại nguyên văn bài làm theo từng trang, từng dòng'+(toan?', giữ đúng dấu âm, căn, phân số, số mũ, tên điểm và ký hiệu góc':', giữ cả lỗi chính tả')+'. Đánh số dòng từ trên xuống.',
 '2. Tách phần học sinh tự làm, phần chữa của người khác, phần gạch bỏ và trang ghi nhớ. Chỉ chấm phần học sinh tự làm.',
 '3. Chữ mờ, thiếu trang hoặc thiếu đề mà có thể làm đổi điểm thì ghi [Cần xác nhận], nói rõ chỗ cần chụp lại. Không cho 0 điểm vì lỗi ảnh.',
 toan?'4. Không viết hộ điều kiện hay bước chứng minh còn thiếu. Không suy ra tính chất hình học từ nét vẽ. Cách giải khác mà đúng vẫn được đủ điểm. Không trừ hai lần cho cùng một lỗi.':'4. Mỗi nhận xét quan trọng phải dẫn một cụm từ có thật trong bài. Tôn trọng cách hiểu khác nếu có căn cứ. Không sửa câu rồi chấm bản đã sửa. Không viết hộ cả bài.',
 '5. Với từng ý: nêu dòng làm bằng chứng, điều đúng, lỗi đầu tiên, điểm đạt trên điểm tối đa.',
 toan?'6. Cuối cùng nêu một gợi ý để học sinh tự sửa và một câu mới cùng kỹ năng, chưa kèm lời giải.':'6. Cuối cùng nêu một điểm làm tốt, nhiều nhất hai lỗi nên sửa trước và một yêu cầu viết lại ngắn.',
 '','KHỐI KẾT QUẢ','Sau phần giải thích, xuất đúng một khối theo mẫu dưới đây để dán về phần mềm. Mỗi ý một dòng, đủ tất cả các ý trong thang điểm. Không dùng dấu | bên trong nội dung. Ý nào chưa rõ thì ghi dấu ? ở ô điểm đạt và đổi trạng thái thành CHO_XAC_NHAN.',
 `MA | ${g.ma} | LAN | ${l.n} | BAREM | ${g.bv}`,'TRANG_THAI | DU_DU_LIEU',...(g.barem.length?g.barem.map(b=>`Y | ${b.y} | điểm đạt | ${F(b.d)} | vị trí trong bài | nhận xét ngắn`):['Y | tên ý | điểm đạt | điểm tối đa | vị trí trong bài | nhận xét ngắn']),`TONG | tổng điểm đạt | ${g.barem.length?F(rd(g.barem.reduce((s,b)=>s+b.d,0),2)):'tổng tối đa'}`,'SUA | một việc học sinh cần sửa','ON | kỹ năng cần ôn'].join('\n')};
/* ----- Đọc khối kết quả -----
   Trả về {loi: lỗi chặn, canh: điều cần xem, tt, y: [{y,d,max,bc,nx}], tong, max, sua, on}. Không tự sửa điểm. */
const soDiem=t=>{t=String(t).trim().replace(/\s/g,'').replace(',','.');if(t==='?'||t==='')return null;const m=t.match(/^\d+(\.\d+)?$/);return m?+t:NaN};
const docKetQua=(tho,g)=>{const l=lanCuoi(g),o={loi:[],canh:[],y:[],sua:[],on:[],tt:'',tong:null,max:null},dong=String(tho).replace(/\*\*|`/g,'').split(/\r?\n/).map(x=>x.replace(/^\s*(?:[-*•>]\s+)?\|?\s*/,'').replace(/\s*\|\s*$/,'').trim()).filter(Boolean);let co=0;
 for(const d of dong){const c=d.split('|').map(x=>x.trim()),k=c[0].toUpperCase();
  if(k==='MA'){co++;const f={};for(let i=0;i<c.length-1;i+=2)f[c[i].toUpperCase()]=c[i+1];o.ma=f.MA;if(f.MA!==g.ma)o.loi.push(`Khối này của bài ${f.MA||'không rõ mã'}, còn đang mở bài ${g.ma}.`);if(+f.LAN!==l.n)o.loi.push(`Khối này chấm lần nộp ${f.LAN||'?'}, còn bài đang ở lần ${l.n}.`);if(f.BAREM&&f.BAREM!==g.bv)o.loi.push(`Thang điểm ${f.BAREM} khác thang đang dùng (${g.bv}).`)}
  else if(k==='TRANG_THAI')o.tt=c[1];
  else if(k==='Y'){const[,y,a,m,bc='',...nx]=c;o.y.push({y:(y||'').replace(/^[ýy]\s+/i,''),d:soDiem(a),max:soDiem(m),bc,nx:nx.join(', ')})}
  else if(k==='TONG'||k==='TỔNG'){o.tong=soDiem(c[1]);o.max=soDiem(c[2])}
  else if(k==='SUA'||k==='SỬA'){if(c[1])o.sua.push(c.slice(1).join(', '))}
  else if(k==='ON'||k==='ÔN'){if(c[1])o.on.push(c.slice(1).join(', '))}}
 if(!co){o.loi.push('Không thấy dòng MA. Chép lại đúng khối kết quả ở cuối câu trả lời.');return o}if(co>1)o.loi.push('Có hơn một khối kết quả. Chỉ dán một khối.');
 return soatKetQua(o,g)};
/* Dùng chung cho kết quả dán vào và điểm nhập tay */
const soatKetQua=(o,g)=>{const B=g.barem,E=(a,b)=>Math.abs(a-b)<.001,ten=o.y.map(y=>y.y);
 for(const y of new Set(ten))if(ten.filter(x=>x===y).length>1)o.loi.push(`Ý ${y} xuất hiện hai lần.`);
 if(B.length){for(const b of B)if(!ten.includes(b.y))o.loi.push(`Thiếu ý ${b.y}.`);for(const y of o.y){const b=B.find(x=>x.y===y.y);if(!b)o.loi.push(`Ý ${y.y} không có trong thang điểm.`);else if(y.max!==null&&!E(y.max,b.d))o.loi.push(`Ý ${y.y}: điểm tối đa ghi ${F(y.max)}, thang là ${F(b.d)}.`)}}else if(!o.y.length)o.loi.push('Chưa có ý nào được chấm.');
 for(const y of o.y){const mx=B.find(x=>x.y===y.y)?.d??y.max;if(Number.isNaN(y.d))o.loi.push(`Ý ${y.y}: không đọc được điểm đạt.`);else if(y.d!==null&&mx!=null&&y.d>mx+.001)o.loi.push(`Ý ${y.y}: ${F(y.d)} vượt quá ${F(mx)}.`)}
 o.cho=o.y.some(y=>y.d===null)||/CHO/i.test(o.tt||'');o.cong=rd(o.y.reduce((s,y)=>s+(y.d||0),0),2);o.toiDa=rd((B.length?B.reduce((s,b)=>s+b.d,0):o.y.reduce((s,y)=>s+(y.max||0),0)),2);
 if(o.cho)o.canh.push('Còn ý cần xác nhận. Kết quả chỉ giữ ở dạng nháp, chưa duyệt được.');else if(o.tong!==null&&!Number.isNaN(o.tong)&&!E(o.tong,o.cong))o.loi.push(`Tổng ghi ${F(o.tong)} nhưng cộng các ý được ${F(o.cong)}.`);
 if(!B.length&&!o.cho)o.canh.push('Bài chưa có thang điểm chính thức, điểm này chỉ để tham khảo.');return o};
const vanTay=t=>bam(String(t).replace(/\s+/g,' ').trim());
/* Ghi kết quả: dán lại y hệt thì không tạo thêm; bản khác thì lưu thành bản mới và nhớ lý do */
const ghiKetQua=(g,o,them={})=>{const l=lanCuoi(g),vt=vanTay(them.tho||JSON.stringify(o.y));const cu=l.kq.find(k=>k.vt===vt);if(cu)return{kq:cu,cu:1};const k={vt,at:Date.now(),y:o.y,diem:o.cong,max:o.toiDa,sua:o.sua,on:o.on,cho:o.cho?1:0,tay:them.tay?1:0,lydo:them.lydo||'',nx:them.nx||'',rieng:them.rieng||''};l.kq.push(k);return{kq:k}};
const duyetGiay=(g,k)=>{const l=lanCuoi(g);for(const x of l.kq)delete x.duyet;k.duyet=Date.now();l.duyet=k.duyet;delete l.tra;const b=S.ses.find(x=>x.id===g.ses);if(b&&!b.duyet)b.duyet=Date.now();suKien('admin',`Duyệt bài giấy ${g.ma}, lần ${l.n}: ${F(k.diem)}/${F(k.max)}`)};
/* Hoàn tác: bài quay về chờ chấm, buổi học tương ứng cũng thôi được tính */
const boDuyet=g=>{const l=lanCuoi(g);for(const x of l.kq)delete x.duyet;delete l.duyet;const b=S.ses.find(x=>x.id===g.ses);if(b&&!g.lan.some(x=>x.duyet))b.duyet=0;suKien('admin',`Bỏ duyệt bài giấy ${g.ma}`)};
const traGiay=(g,vi)=>{const l=lanCuoi(g);l.tra=vi||'Chụp lại cho rõ rồi nộp lại nhé.';delete l.nop;suKien('admin',`Trả lại bài giấy ${g.ma}`)};
/* điểm bài giấy theo từng kỹ năng, chỉ để xem, không đổi bậc hay thưởng */
const diemGiayKN=()=>{const o={};for(const g of S.giay)for(const l of g.lan){const k=kqDuyet(l);if(!k||l.n>1)continue;const m=new Map(g.kn||[]);for(const y of k.y){const kn=m.get(y.y);if(!kn||y.d===null)continue;const b=g.barem.find(x=>x.y===y.y);(o[kn]??=[0,0]);o[kn][0]+=y.d;o[kn][1]+=b?b.d:y.max||0}}return o};
/* Lịch sử điểm thi theo từng cấu trúc đề */
const TENTHI={toan:'Toán, cấu trúc Hà Nội','toan-hoc':'Toán, phần đã học','toan-cu':'Toán, đề học kỳ I','toan-tn':'Toán trắc nghiệm kiểu các tỉnh','toan-tn-hoc':'Toán trắc nghiệm, phần đã học',anh:'Tiếng Anh, 40 câu','anh-hoc':'Tiếng Anh, phần đã học',van:'Ngữ văn, cấu trúc Hà Nội'};
const diemThi=()=>{const o={};for(const b of S.ses)if(b.kind==='thithu'&&b.done){const g=S.giay.find(x=>x.ses===b.id),k=g&&kqDuyet(g.lan[0]),d=b.diemthi!=null?[b.diemthi,b.maxthi||10]:k?[k.diem,k.max]:null;(o[b.loai||b.sub]??=[]).push({at:b.start,d,hoc:b.hocthi})}return o};
