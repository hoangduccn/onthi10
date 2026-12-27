/* Nhận ra lỗi hay gặp ở câu Toán nhập số. Trả về câu nhận xét hoặc '' */
const LYDO=['Đọc nhầm đề','Hổng kiến thức','Tính sai, làm ẩu','Lập luận thiếu','Diễn đạt chưa đúng','Thiếu thời gian','Đoán bừa'],LYCU={'Làm ẩu, nhầm':'Tính sai, làm ẩu','Không biết cách làm':'Hổng kiến thức','Không hiểu đề hoặc từ':'Đọc nhầm đề'};
const doanLoi=(q,v)=>{if(q.kind!=='so')return'';const x=v.map(y=>docSo(y,q.u));if(x.some(y=>!y))return'';const u=x.map(y=>y.v),a=q.a,g=(p,r)=>Math.abs(p-r)<=Math.max(q.tol||0,1e-3);
 if(a.length===2){if(g(u[0],a[1])&&g(u[1],a[0]))return'Hai giá trị đúng nhưng nhập ngược chỗ. Đọc lại thứ tự đề yêu cầu.';
  const k=a.map((y,i)=>g(u[i],y));if(a.every((y,i)=>g(Math.abs(u[i]),Math.abs(y))))return'Đúng số nhưng sai dấu. Xem lại bước chuyển vế hoặc phá ngoặc.';if(k[0]!==k[1])return'Đúng một giá trị, sai giá trị còn lại. Thay cả hai vào đề để kiểm tra trước khi nộp.';return''}
 const y=u[0],z=a[0];
 if(q.id==='can4b'&&Math.abs(y-z)===1)return'Lệch đúng 1 số. Xem lại hai đầu khoảng (có lấy x = 0 không) và giá trị bị điều kiện loại.';
 if(q.id==='bpt3b'&&Math.abs(y-z)===1)return'Lệch đúng 1 số. Xem lại hai đầu khoảng, bên nào có dấu bằng thì mới lấy số đó.';
 if(/^bpt(2a|3)/.test(q.id)&&Math.abs(y-z)===1)return'Lệch đúng 1 đơn vị. Xem lại cách làm tròn khi x phải là số nguyên và dấu bằng.';
 if(/^bpt4b$/.test(q.id)&&y<z)return'Có thể đã dùng Cauchy trực tiếp mà quên điều kiện của x, nên dấu bằng không xảy ra.';
 if(/^(lg2a|lg2b|lg3a|lg4)/.test(q.id)&&Math.abs(y-z)<=Math.abs(z)*.03)return'Gần đúng, có thể làm tròn sớm hoặc làm tròn sai chữ số. Chỉ làm tròn ở bước cuối.';
 if(z&&g(y,-z))return'Đúng số nhưng sai dấu. Xem lại bước chuyển vế hoặc chia cho số âm.';
 if(z>0&&g(y*y,z))return'Mới tìm được căn của kết quả. Còn thiếu bước bình phương.';
 if(y>0&&g(y,z*z))return'Kết quả đang bị bình phương. Còn thiếu bước lấy căn.';
 if(z&&g(y,2*z))return'Kết quả gấp đôi đáp số. Xem lại có quên chia đôi không.';
 if(z&&g(2*y,z))return'Kết quả bằng nửa đáp số. Xem lại có quên nhân đôi không.';
 if(z&&g(y*z,1))return'Bị ngược tử và mẫu.';
 if(q.id.startsWith('lg1')&&z<1&&g(y*y+z*z,1))return'Nhầm sin với côsin. Xác định lại cạnh đối và cạnh kề.';
 return''};
