/* Đề thi thử ra giấy. Nội dung chỉ dùng phần đã học ở học kỳ I. */
const DETHI_TOAN=[
{id:'tt1',t:'Đề thi thử Toán số 1',phut:120,q:`Bài 1 (2 điểm). Cho hai biểu thức A = «√{x} + 2|√{x} + 1» và B = «√{x}|√{x} − 2» + «2|√{x} + 2» − «8|x − 4» với x ≥ 0, x ≠ 4.
a) Tính giá trị của A khi x = 9.
b) Chứng minh B = «√{x} + 6|√{x} + 2».
c) Đặt P = A · B. Tìm các số nguyên x để P nhận giá trị nguyên.

Bài 2 (2 điểm). Hai lớp 9A và 9B có 82 học sinh tham gia trồng cây. Mỗi học sinh lớp 9A trồng 3 cây, mỗi học sinh lớp 9B trồng 4 cây, cả hai lớp trồng được 288 cây. Tính số học sinh tham gia của mỗi lớp.

Bài 3 (2 điểm).
a) Giải hệ phương trình: 2x + 3y = 12 và 5x − y = 13.
b) Giải bất phương trình 3(x − 2) − 5 < 5x + 1.
c) Giải phương trình (2x − 1)^{2} = (x + 3)^{2}.

Bài 4 (3,5 điểm). Cho đường tròn (O; R) đường kính AB, điểm C thuộc đường tròn (C khác A, B). Tiếp tuyến tại A của đường tròn cắt đường thẳng BC tại D.
a) Chứng minh tam giác ABC vuông và BC · BD = 4R^{2}.
b) Gọi I là trung điểm của AD. Chứng minh IC là tiếp tuyến của đường tròn (O).
c) Kẻ CH ⊥ AB tại H. Gọi K là giao điểm của BI và CH. Chứng minh K là trung điểm của CH.

Bài 5 (0,5 điểm). Người ta dùng 40 m lưới để rào ba cạnh của một mảnh vườn hình chữ nhật, cạnh còn lại là bức tường có sẵn. Tính diện tích lớn nhất của mảnh vườn.`,s:`Bài 1.
a) x = 9 (thỏa mãn điều kiện), √{x} = 3 nên A = «5|4».
b) B = «√{x}(√{x} + 2) + 2(√{x} − 2) − 8|(√{x} − 2)(√{x} + 2)» = «x + 4√{x} − 12|(√{x} − 2)(√{x} + 2)» = «(√{x} − 2)(√{x} + 6)|(√{x} − 2)(√{x} + 2)» = «√{x} + 6|√{x} + 2».
c) P = «√{x} + 6|√{x} + 1» = 1 + «5|√{x} + 1». P nguyên thì √{x} là số hữu tỉ, mà x nguyên nên √{x} nguyên và √{x} + 1 là ước dương của 5. √{x} + 1 = 1 cho x = 0; √{x} + 1 = 5 cho x = 16. Cả hai thỏa mãn điều kiện.
Bài 2. Gọi số học sinh lớp 9A, 9B là x, y (x, y nguyên dương, nhỏ hơn 82). Có x + y = 82 và 3x + 4y = 288. Giải được x = 40, y = 42 (thỏa mãn). Lớp 9A có 40 học sinh, lớp 9B có 42 học sinh.
Bài 3.
a) y = 5x − 13, thay vào: 17x = 51, x = 3, y = 2.
b) 3x − 11 < 5x + 1, −2x < 12, x > −6.
c) 2x − 1 = x + 3 cho x = 4; 2x − 1 = −x − 3 cho x = −«2|3».
Bài 4.
a) OA = OB = OC nên tam giác ABC vuông tại C. Tam giác ABC và tam giác DBA có góc B chung, góc ACB = góc DAB = 90° nên đồng dạng, suy ra «BC|BA» = «BA|BD», BC · BD = BA^{2} = 4R^{2}.
b) Tam giác ACD vuông tại C, CI là trung tuyến ứng với cạnh huyền nên IC = IA. Hai tam giác IAO và ICO bằng nhau (c.c.c) nên góc ICO = góc IAO = 90°. C thuộc (O) nên IC là tiếp tuyến.
c) CH và AD cùng vuông góc với AB nên CH // AD. Theo hệ quả định lí Thalès: «CK|DI» = «BK|BI» = «KH|IA». Mà DI = IA nên CK = KH.
Bài 5. Gọi cạnh vuông góc với tường là x (m, 0 < x < 20), diện tích S = x(40 − 2x) = 200 − 2(x − 10)^{2} ≤ 200. Lớn nhất bằng 200 m^{2} khi x = 10.`},
{id:'tt2',t:'Đề thi thử Toán số 2',phut:120,q:`Bài 1 (2 điểm). Cho hai biểu thức A = «√{x} + 1|√{x} − 1» và B = «√{x}|√{x} + 3» + «2√{x}|√{x} − 3» − «3x + 9|x − 9» với x ≥ 0, x ≠ 1, x ≠ 9.
a) Tính giá trị của A khi x = 25.
b) Rút gọn B.
c) Tìm số nguyên x lớn nhất để B > «1|3».

Bài 2 (2 điểm). Hai đội công nhân cùng làm một công việc thì 12 ngày xong. Nếu đội thứ nhất làm trong 5 ngày rồi nghỉ, đội thứ hai làm tiếp trong 15 ngày thì cả hai đội hoàn thành được 75% công việc. Hỏi nếu làm một mình thì mỗi đội làm xong trong bao lâu?

Bài 3 (2 điểm).
a) Giải hệ phương trình: 3x − 2y = 4 và 2x + y = 5.
b) Giải phương trình «2|x − 1» + «3|x + 1» = «4x + 2|x^{2} − 1».
c) Một hãng taxi tính 12 000 đồng cho ki-lô-mét đầu tiên và 14 500 đồng cho mỗi ki-lô-mét tiếp theo. Với 150 000 đồng, một người đi được nhiều nhất bao nhiêu ki-lô-mét (số ki-lô-mét là số nguyên)?

Bài 4 (3,5 điểm). Cho nửa đường tròn (O; R) đường kính AB. Kẻ hai tiếp tuyến Ax, By cùng phía với nửa đường tròn. Qua điểm M thuộc nửa đường tròn (M khác A, B), kẻ tiếp tuyến cắt Ax, By lần lượt tại C, D.
a) Chứng minh CD = AC + BD và góc COD = 90°.
b) Chứng minh AC · BD = R^{2}.
c) Gọi N là giao điểm của AD và BC. Chứng minh MN vuông góc với AB.

Bài 5 (0,5 điểm). Một khu đất hình chữ nhật có diện tích 98 m^{2}. Người ta làm hàng rào mặt trước hết 150 nghìn đồng mỗi mét, ba mặt còn lại hết 50 nghìn đồng mỗi mét. Tính chi phí nhỏ nhất để rào khu đất.`,s:`Bài 1.
a) x = 25 (thỏa mãn điều kiện), √{x} = 5 nên A = «6|4» = «3|2».
b) B = «√{x}(√{x} − 3) + 2√{x}(√{x} + 3) − 3x − 9|(√{x} − 3)(√{x} + 3)» = «3√{x} − 9|(√{x} − 3)(√{x} + 3)» = «3|√{x} + 3».
c) «3|√{x} + 3» > «1|3» khi √{x} + 3 < 9, √{x} < 6, 0 ≤ x < 36. Số nguyên lớn nhất là x = 35 (thỏa mãn điều kiện).
Bài 2. Gọi thời gian làm một mình của đội một, đội hai là x, y (ngày; x, y > 12). Có «1|x» + «1|y» = «1|12» và «5|x» + «15|y» = «3|4». Giải được «1|y» = «1|30», «1|x» = «1|20», nên x = 20, y = 30 (thỏa mãn). Đội một 20 ngày, đội hai 30 ngày.
Bài 3.
a) y = 5 − 2x, thay vào: 7x = 14, x = 2, y = 1.
b) Điều kiện x ≠ ±1. Quy đồng: 2(x + 1) + 3(x − 1) = 4x + 2, 5x − 1 = 4x + 2, x = 3 (thỏa mãn).
c) 12 000 + 14 500(x − 1) ≤ 150 000 nên x − 1 ≤ 9,5..., x ≤ 10,5... Đi được nhiều nhất 10 km.
Bài 4.
a) CA = CM, DB = DM (hai tiếp tuyến cắt nhau), M nằm giữa C và D nên CD = AC + BD. OC, OD là phân giác của hai góc kề bù AOM, MOB nên góc COD = 90°.
b) OM ⊥ CD. Trong tam giác vuông COD, đường cao OM cho OM^{2} = MC · MD. Vậy AC · BD = R^{2}.
c) AC // BD (cùng vuông góc với AB) nên «CN|NB» = «AC|BD» = «CM|MD». Theo định lí Thalès đảo trong tam giác CBD, MN // BD. Mà BD ⊥ AB nên MN ⊥ AB.
Bài 5. Gọi mặt trước dài x (m), cạnh kia dài y (m), xy = 98. Chi phí (nghìn đồng): 150x + 50x + 2 · 50y = 200x + 100y ≥ 2√{200x · 100y} = 2√{20 000 · 98} = 2 800. Dấu bằng khi 200x = 100y, tức x = 7, y = 14. Chi phí nhỏ nhất là 2 800 000 đồng.`}];
const DETHI_VAN=[
{id:'vt1',t:'Đề thi thử Văn số 1',phut:120,q:`PHẦN I. ĐỌC HIỂU (4 điểm)
Đọc văn bản sau và trả lời câu hỏi.
Hồi nhỏ, tôi hay cùng ông nội ra vườn vào mỗi sáng chủ nhật. Ông không dạy tôi trồng cây bằng lời. Ông đưa cho tôi một hạt đậu, chỉ vào khoảng đất trống rồi đi làm việc khác. Tuần sau, hạt không mọc. Tôi đào lên, thấy nó đã thối vì tôi tưới quá nhiều. Ông chỉ cười và đưa cho tôi hạt thứ hai.
Phải đến hạt thứ tư, tôi mới có một cái cây. Nó gầy guộc, nghiêng về một bên, nhưng tôi ngắm nó mãi không chán. Lớn lên, tôi mới hiểu vì sao hôm ấy ông không nhắc tôi một câu nào. Nếu ông nói trước, tôi sẽ có cái cây sớm hơn ba tuần. Còn ông im lặng, tôi có được thứ ở lại với mình lâu hơn một cái cây: tôi biết rằng làm hỏng một việc chưa phải là hết.

Câu 1 (0,5 điểm). Văn bản được kể theo ngôi thứ mấy?
Câu 2 (0,5 điểm). Vì sao hạt đậu đầu tiên không mọc?
Câu 3 (1 điểm). Chỉ ra và nêu tác dụng của một chi tiết miêu tả cái cây đầu tiên.
Câu 4 (1 điểm). Em hiểu câu “làm hỏng một việc chưa phải là hết” như thế nào?
Câu 5 (1 điểm). Em có đồng tình với cách dạy của người ông không? Vì sao?

PHẦN II. VIẾT (6 điểm)
Câu 1 (2 điểm). Viết đoạn văn (khoảng 200 chữ) nêu cảm nhận của em về nhân vật người ông trong văn bản trên.
Câu 2 (4 điểm). Viết bài văn nghị luận (khoảng 400 chữ) về vấn đề: Học sinh nên làm gì để biết đứng dậy sau thất bại?`,s:`Gợi ý chấm:
Câu 1. Ngôi thứ nhất, người kể xưng “tôi”.
Câu 2. Vì nhân vật tôi tưới quá nhiều nước, hạt bị thối.
Câu 3. Ví dụ: “gầy guộc, nghiêng về một bên”. Cây không đẹp nhưng làm nổi bật niềm vui và sự trân trọng thành quả do chính mình làm ra.
Câu 4. Thất bại là một bước của việc học; còn làm lại thì còn cơ hội.
Câu 5. Nêu rõ đồng tình hay không, có lí lẽ. Nên nhìn cả hai phía: tự trải nghiệm thì nhớ lâu, nhưng có việc nguy hiểm thì cần được nhắc trước.
Phần viết, câu 1: đúng hình thức đoạn văn; ông kiên nhẫn, tin cháu, dạy bằng trải nghiệm; có dẫn chi tiết cười, đưa hạt thứ hai, im lặng.
Phần viết, câu 2: nêu vấn đề; biểu hiện và nguyên nhân sợ thất bại; giải pháp cụ thể (nhìn lại lỗi, chia nhỏ việc, nhờ giúp đỡ, thử lại); phản biện; liên hệ bản thân.`},
{id:'vt2',t:'Đề thi thử Văn số 2',phut:120,q:`PHẦN I. ĐỌC HIỂU (4 điểm)
Đọc văn bản sau và trả lời câu hỏi.
Một chiếc điện thoại trung bình rung lên hàng chục lần mỗi ngày. Mỗi lần như thế, ta chỉ liếc nhìn vài giây. Vài giây thì có đáng gì? Nhưng điều bị mất không phải là vài giây ấy. Khi đang làm một việc cần suy nghĩ mà bị cắt ngang, đầu óc ta giống như người đang bơi giữa hồ bỗng bị gọi vào bờ: muốn trở lại giữa hồ, ta phải bơi lại từ đầu.
Có người bảo mình có thể vừa học vừa trả lời tin nhắn. Thực ra, họ không làm hai việc cùng lúc mà đang chạy qua chạy lại giữa hai việc, và mệt vì những lần chạy ấy. Tập trung không phải là tài năng trời cho. Nó gần giống một thói quen: cất điện thoại sang phòng khác, chọn một việc, làm cho xong, rồi mới đứng dậy.

Câu 1 (0,5 điểm). Xác định phương thức biểu đạt chính của văn bản.
Câu 2 (0,5 điểm). Theo tác giả, người vừa học vừa trả lời tin nhắn thực ra đang làm gì?
Câu 3 (1 điểm). Chỉ ra và nêu tác dụng của biện pháp so sánh trong đoạn thứ nhất.
Câu 4 (1 điểm). Vì sao tác giả cho rằng tập trung “gần giống một thói quen”?
Câu 5 (1 điểm). Em rút ra được việc cụ thể nào để áp dụng cho việc học của mình?

PHẦN II. VIẾT (6 điểm)
Câu 1 (2 điểm). Viết đoạn văn (khoảng 200 chữ) phân tích cách lập luận của tác giả trong văn bản trên.
Câu 2 (4 điểm). Viết bài văn nghị luận (khoảng 400 chữ) về vấn đề: Học sinh cần làm gì để sử dụng điện thoại hợp lí?`,s:`Gợi ý chấm:
Câu 1. Nghị luận.
Câu 2. Chạy qua chạy lại giữa hai việc, không phải làm cùng lúc.
Câu 3. So sánh đầu óc bị cắt ngang với người đang bơi giữa hồ bị gọi vào bờ. Tác dụng: hình ảnh cụ thể, dễ hình dung cái giá của việc bị gián đoạn, tăng sức thuyết phục.
Câu 4. Vì tập trung có được nhờ những việc nhỏ lặp lại hằng ngày (cất điện thoại, chọn một việc, làm cho xong), ai cũng rèn được.
Câu 5. Nêu một việc cụ thể, có thời gian, có cách làm.
Phần viết, câu 1: đúng hình thức đoạn văn; chỉ ra cách nêu câu hỏi, so sánh, phản bác ý kiến trái chiều, kết bằng việc làm cụ thể; có dẫn từ ngữ.
Phần viết, câu 2: nêu vấn đề; thực trạng, nguyên nhân; hậu quả và cả mặt có ích; giải pháp cho bản thân, gia đình, nhà trường; liên hệ.`}];
