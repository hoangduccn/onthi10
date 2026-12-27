/* Máy ra đề Ngữ văn theo cấu trúc Hà Nội 2025–2026: đọc hiểu 4 điểm (0,5 + 0,5 + 1 + 1 + 1), đoạn văn 200 chữ 2 điểm, bài văn 400 chữ 4 điểm.
   Mỗi đề ghép một ngữ liệu với một vấn đề nghị luận xã hội. Ngữ liệu trong file này đều do phần mềm tự soạn, không lấy của tác giả nào. */
const VAN_LIEU=[
{id:'vl1',loai:'thơ tự do',t:'Mẹ và cái đèn bàn',p:`Mẹ mua cho con cái đèn bàn
ánh sáng vàng như lòng đỏ trứng gà
đủ để con thấy một trang vở
không đủ để con thấy tay mẹ đang run

Đêm nào con học khuya
bếp cũng thức
nồi cháo thở phập phù
như người đợi cửa

Có lần con ngẩng lên
thấy trên tường bóng mẹ to bằng quả núi
mà lưng mẹ thì nhỏ
nhỏ như dấu phẩy
giữa hai việc chưa xong

Sau này con đi xa
qua những thành phố không bao giờ tắt điện
vẫn thấy mình ngồi trong vòng sáng ấy
vòng sáng bằng chiếc bánh đa
mà đi mãi không ra khỏi.`,q:[
['Xác định thể thơ của văn bản và chỉ ra một dấu hiệu để nhận biết.',.5,'Thể thơ tự do (0,25). Dấu hiệu: số chữ các dòng không đều, không theo khổ và vần cố định (0,25).'],
['Tìm hai hình ảnh gợi tả sự vất vả của người mẹ.',.5,'Mỗi hình ảnh đúng 0,25: tay mẹ đang run; lưng mẹ nhỏ như dấu phẩy; bếp thức, nồi cháo đêm.'],
['Phân tích tác dụng của biện pháp nhân hoá trong hai dòng thơ “nồi cháo thở phập phù / như người đợi cửa”.',1,'Chỉ ra từ ngữ nhân hoá: thở, như người đợi cửa (0,25). Tác dụng: làm nồi cháo sống động, gần gũi (0,25); cho thấy sự chờ đợi, quan tâm lặng lẽ của mẹ (0,25); thể hiện tình cảm biết ơn của người con (0,25).'],
['Em hiểu thế nào về hai dòng thơ cuối: “vòng sáng bằng chiếc bánh đa / mà đi mãi không ra khỏi”?',1,'Vòng sáng nhỏ là nơi con ngồi học, có mẹ bên cạnh (0,5). Đi mãi không ra khỏi: tình mẹ theo con suốt đời, dù đi xa vẫn nhớ (0,5).'],
['Từ bài thơ, em hãy viết 5–7 dòng về một việc cụ thể em có thể làm để người thân bớt vất vả.',1,'Nêu được việc cụ thể (0,5), nói được vì sao việc ấy có ý nghĩa và cách làm (0,5).']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích hình ảnh người mẹ trong bài thơ ở phần Đọc hiểu.','Người mẹ tần tảo: tay run, lưng nhỏ như dấu phẩy, việc chưa xong. Người mẹ lặng lẽ chờ đợi, chăm sóc: bếp thức, nồi cháo. Trong mắt con, mẹ vừa lớn lao (bóng to bằng quả núi) vừa nhỏ bé. Nghệ thuật: tương phản, so sánh lạ, nhân hoá, giọng kể nhỏ nhẹ.']},
{id:'vl2',loai:'thơ tự do',t:'Những đứa trẻ thả diều',p:`Chiều nào chúng cũng ra bờ đê
mang theo cánh diều dán bằng giấy báo
tin thời tiết nằm bên cánh trái
bên cánh phải là giá lúa hôm qua

Gió nhấc tờ báo lên
đọc to cho cả cánh đồng nghe
những dòng chữ chưa bao giờ được bay cao đến thế

Có đứa ngửa mặt cười, hở chiếc răng sún
nắm sợi dây như nắm một lời hứa
đầu bên kia là bầu trời
bầu trời giật nhẹ
hỏi: em có muốn đi không?

Người lớn đi qua, tay đầy cỏ
dừng lại một phút
nhìn lên
rồi cúi xuống tìm trong túi áo mình
một sợi dây đã đứt từ lâu.`,q:[
['Xác định nhân vật trung tâm được nói tới trong bài thơ.',.5,'Những đứa trẻ thả diều trên bờ đê.'],
['Cánh diều trong bài được làm bằng gì? Trên hai cánh có những gì?',.5,'Dán bằng giấy báo (0,25); một bên là tin thời tiết, một bên là giá lúa (0,25).'],
['Chỉ ra và nêu tác dụng của biện pháp tu từ trong câu thơ “nắm sợi dây như nắm một lời hứa”.',1,'So sánh việc nắm dây diều với nắm một lời hứa (0,5). Tác dụng: cho thấy niềm tin, sự nâng niu của trẻ với ước mơ; câu thơ giàu hình ảnh, cảm xúc (0,5).'],
['Hình ảnh “một sợi dây đã đứt từ lâu” gợi cho em suy nghĩ gì về người lớn trong bài thơ?',1,'Người lớn từng có tuổi thơ, từng mơ ước (0,5); cuộc mưu sinh khiến họ đánh rơi ước mơ, giờ nhìn lũ trẻ mà tiếc nhớ (0,5).'],
['Có người nói: “Lớn lên là phải bỏ lại những ước mơ trẻ con”. Em có đồng ý không? Vì sao? (5–7 dòng)',1,'Nêu rõ ý kiến (0,25), lí lẽ hợp lí (0,5), có ví dụ hoặc liên hệ (0,25). Đồng ý, không đồng ý hay đồng ý một phần đều được.']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích hình ảnh những đứa trẻ trong ba khổ thơ đầu.','Trẻ em nông thôn nghèo mà hồn nhiên: diều dán giấy báo, răng sún, nụ cười. Giàu ước mơ: nắm dây như nắm lời hứa, trò chuyện với bầu trời. Nghệ thuật: nhân hoá gió và bầu trời, so sánh, chi tiết đời thường.']},
{id:'vl3',loai:'thơ tám chữ',t:'Cây bàng cổng trường',p:`Cây bàng già đứng canh cổng trường xưa
Đã đếm hết bao mùa thi nắng đổ
Vòm lá xoè như bàn tay ai nhỏ
Che cho từng tốp áo trắng qua mưa

Có đứa buồn, tựa gốc, chẳng ai hay
Cây rụng xuống một chiếc lá đỏ thắm
Như người bạn ít lời mà sâu đậm
Không hỏi gì, chỉ đặt vào bàn tay

Rồi đứa ấy đi qua biển qua ngàn
Một chiều nọ trở về, tóc đã bạc
Gốc bàng cũ còn nguyên vết dao khắc
Tên một thời lớn lên với vòng gỗ.`,q:[
['Xác định phương thức biểu đạt chính của bài thơ.',.5,'Biểu cảm.'],
['Chỉ ra hai chi tiết cho thấy cây bàng gắn bó với học trò.',.5,'Mỗi chi tiết 0,25: đếm bao mùa thi; che cho từng tốp áo trắng; rụng một chiếc lá vào bàn tay đứa trẻ đang buồn; còn nguyên vết khắc tên.'],
['Phân tích tác dụng của biện pháp nhân hoá trong khổ thơ thứ hai.',1,'Nhân hoá: cây như người bạn ít lời, không hỏi gì, đặt lá vào bàn tay (0,25). Tác dụng: cây hiện lên có tâm hồn, biết an ủi (0,5); gợi vẻ đẹp của sự quan tâm lặng lẽ (0,25).'],
['Em hiểu câu thơ “Tên một thời lớn lên với vòng gỗ” như thế nào?',1,'Vết khắc tên to dần theo thân cây (0,5); kỉ niệm tuổi học trò không mất đi mà lớn lên cùng năm tháng (0,5).'],
['Theo em, khi một người bạn đang buồn, im lặng ở bên hay hỏi han, khuyên nhủ thì tốt hơn? (5–7 dòng)',1,'Chọn và giải thích hợp lí (0,75), có liên hệ thực tế (0,25).']],
v:['Viết đoạn văn (khoảng 200 chữ) ghi lại cảm nghĩ của em về bài thơ.','Cảm xúc chung: ấm áp, bâng khuâng. Cây bàng như người bạn lớn: canh cổng, che mưa, an ủi. Thời gian trôi nhưng tình cảm còn nguyên. Nghệ thuật: nhân hoá xuyên suốt, so sánh, nhịp thơ tám chữ chậm rãi.']},
{id:'vl4',loai:'thơ tự do',t:'Bố sửa xe',p:`Bố sửa xe ở đầu ngõ
hai mươi năm
biết tên từng con ốc

Tay bố đen
xà phòng nào cũng chịu
con từng giấu bàn tay ấy
sau cánh cổng trường

Hôm xe con tuột xích giữa đường
mưa
con lật xe, làm y như bố
ngón tay trượt, đau, đen kịt
xích vào khớp kêu một tiếng "tách"

Con ngồi nhìn hai bàn tay mình
lần đầu tiên thấy chúng đẹp
lần đầu tiên muốn chạy thật nhanh về ngõ
để gọi thật to: Bố!`,q:[
['Ai là người bộc lộ cảm xúc trong bài thơ?',.5,'Người con.'],
['Tìm những từ ngữ, hình ảnh miêu tả đôi bàn tay của người bố.',.5,'Tay bố đen; xà phòng nào cũng chịu.'],
['Câu thơ “biết tên từng con ốc” sử dụng cách nói gì? Nêu tác dụng.',1,'Cách nói quá, nhân hoá con ốc như người quen có tên (0,5). Tác dụng: cho thấy bố gắn bó, thạo nghề, yêu nghề suốt hai mươi năm (0,5).'],
['Vì sao người con “lần đầu tiên thấy chúng đẹp”?',1,'Vì khi tự làm công việc của bố, con hiểu nỗi vất vả và giá trị của đôi tay lao động (0,5); từ xấu hổ chuyển thành trân trọng, biết ơn (0,5).'],
['Em rút ra bài học gì về cách nhìn nhận công việc của những người xung quanh? (5–7 dòng)',1,'Nêu bài học rõ (0,5), giải thích và liên hệ (0,5).']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích sự thay đổi trong tình cảm của người con đối với bố.','Trước: xấu hổ, giấu bàn tay bố sau cổng trường. Bước ngoặt: xe tuột xích giữa mưa, tự tay sửa. Sau: thấy đôi tay đẹp, muốn chạy về gọi bố. Nghệ thuật: chi tiết đôi tay lặp lại, câu thơ ngắn, kết mở bằng tiếng gọi.']},
{id:'vl5',loai:'truyện ngắn',t:'Hai bát phở',p:`Quán của bà Tẹo mở từ bốn giờ sáng, khi phố còn ngủ. Khách đầu tiên bao giờ cũng là một ông lão kéo xe. Ông gọi một bát không thịt, ngồi ở cái bàn trong góc, ăn thật chậm.
Mùa đông năm ấy, có hôm ông không đến một mình. Theo sau ông là một thằng bé chừng tám tuổi, cháu ông, áo mỏng, môi tím. Ông gọi một bát, đẩy sang cho cháu, rồi quay mặt ra đường, bảo ông ăn rồi. Thằng bé cúi xuống ăn được ba thìa thì dừng lại, đẩy bát về phía ông: “Cháu cũng no rồi.”
Bà Tẹo đứng sau nồi nước dùng, khói bốc làm cay mắt. Bà múc thêm một bát, đầy thịt, đặt xuống giữa bàn, giọng gắt gỏng: “Hôm nay khách đặt rồi không lấy. Hai ông cháu ăn hộ, đổ đi phí của trời.”
Từ hôm đó, sáng nào cũng có một người khách đặt phở rồi không đến lấy. Ông lão không hỏi. Bà Tẹo cũng không giải thích. Chỉ có cái tạp dề của bà là ngày nào cũng ướt một góc, chỗ bà hay đưa lên lau mắt, rồi đổ tại khói.`,q:[
['Xác định ngôi kể của câu chuyện.',.5,'Ngôi thứ ba.'],
['Chi tiết nào cho thấy hai ông cháu nhường nhau?',.5,'Ông đẩy bát cho cháu, bảo ông ăn rồi (0,25); cháu ăn ba thìa rồi đẩy lại, bảo cháu cũng no (0,25).'],
['Vì sao bà Tẹo lại nói bằng “giọng gắt gỏng” và bịa ra chuyện khách đặt rồi không lấy?',1,'Bà muốn giúp mà không làm hai ông cháu ngại, giữ lòng tự trọng cho họ (0,5); giọng gắt để che đi sự xúc động, thương cảm (0,5).'],
['Nêu tác dụng của chi tiết cái tạp dề “ướt một góc” ở cuối truyện.',1,'Chi tiết kín đáo cho thấy bà khóc vì thương (0,5); khắc hoạ người phụ nữ ngoài cứng cỏi trong nhân hậu, để lại dư âm (0,5).'],
['Theo em, cách giúp đỡ của bà Tẹo có điều gì đáng học? (5–7 dòng)',1,'Chỉ ra điều đáng học: tế nhị, tôn trọng người được giúp, không kể công (0,75); liên hệ (0,25).']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật bà Tẹo trong truyện.','Bên ngoài: gắt gỏng, nói cộc. Bên trong: nhân hậu, tinh tế, giúp người mà giữ thể diện cho họ. Bền bỉ: sáng nào cũng có “người khách không đến”. Nghệ thuật: khắc hoạ qua lời nói, hành động, chi tiết tạp dề; kể ngôi thứ ba kiệm lời.']},
{id:'vl6',loai:'truyện ngắn',t:'Điểm mười của Lâm',p:`Khi trả bài kiểm tra, cô giáo đặt tờ giấy của Lâm xuống bàn, mỉm cười. Mười điểm. Cả lớp ồ lên. Lâm nhìn con số đỏ chót, rồi nhìn xuống câu cuối cùng. Đáp số của Lâm là 48. Đáp số cô chữa trên bảng là 84.
Lâm gấp bài lại. Tim đập như có ai gõ cửa. Không ai biết. Thằng Khải ngồi bên cạnh, tám điểm, vỗ vai: “Đỉnh thế!” Lâm cười, mà thấy miệng mình cứng như gỗ.
Suốt hai tiết sau, Lâm không nghe được chữ nào. Con số 48 cứ nhảy nhót giữa các dòng Lịch sử. Lâm tự nhủ: lỗi của cô, có phải của mình đâu. Rồi lại tự hỏi: thế sao phải gấp bài nhỏ đến thế?
Trống tan trường. Lâm đứng trước cửa phòng giáo viên, tay ướt mồ hôi, ba lần quay đi, ba lần quay lại. Cuối cùng em bước vào.
Hôm sau, trong sổ điểm có một con số chín. Không ai trong lớp hiểu vì sao Lâm được sửa điểm xuống mà lại vừa đi vừa huýt sáo.`,q:[
['Xác định tình huống của truyện.',.5,'Lâm được điểm mười do cô chấm nhầm và chỉ mình Lâm biết.'],
['Chi tiết nào cho thấy Lâm không yên lòng sau khi nhận bài? Nêu hai chi tiết.',.5,'Mỗi chi tiết 0,25: tim đập như có ai gõ cửa; miệng cứng như gỗ; hai tiết không nghe được chữ nào; gấp bài thật nhỏ.'],
['Phân tích tác dụng của câu hỏi “thế sao phải gấp bài nhỏ đến thế?”',1,'Câu hỏi tự vấn của nhân vật (0,25); cho thấy lương tâm lên tiếng, Lâm nhận ra mình đang che giấu (0,5); tạo bước chuyển cho hành động sau đó (0,25).'],
['Vì sao Lâm bị sửa điểm xuống mà lại “vừa đi vừa huýt sáo”?',1,'Vì đã trung thực, trút được gánh nặng trong lòng (0,5); điều Lâm được lớn hơn một điểm: sự thanh thản, tự trọng (0,5).'],
['Nếu là Khải và biết chuyện, em sẽ nói gì với Lâm? Vì sao? (5–7 dòng)',1,'Lời nói phù hợp (0,5), giải thích hợp lí (0,5).']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích diễn biến tâm trạng của nhân vật Lâm.','Vui bất ngờ rồi chững lại khi thấy sai. Che giấu, tự bào chữa. Dằn vặt, tự hỏi. Do dự ba lần rồi quyết định. Nhẹ nhõm. Nghệ thuật: độc thoại nội tâm, chi tiết cơ thể, so sánh, kết thúc bất ngờ.']},
{id:'vl7',loai:'truyện ngắn',t:'Người gác đèn biển',p:`Trên hòn đảo nhỏ có ông Khơi gác đèn biển. Đêm nào ông cũng leo một trăm hai mươi bậc thang để thắp đèn. Tàu bè đi qua không ai dừng lại, cũng không ai biết tên ông.
Có lần, một phóng viên trẻ ra đảo. Anh hỏi: “Bao nhiêu năm một mình, bác có thấy công việc này vô nghĩa không? Bây giờ tàu nào cũng có máy định vị rồi.”
Ông Khơi không trả lời ngay. Ông dẫn anh lên đỉnh tháp, chỉ xuống mặt nước đen: “Năm kia có một chiếc thuyền cá. Bão, máy hỏng, định vị cũng hỏng. Người ta bảo suốt đêm chỉ nhìn thấy mỗi cái đèn này. Bảy người.”
“Thế họ có quay lại cảm ơn bác không?”
“Có một đứa bé. Nó gửi ra một bức vẽ.” Ông mở ngăn kéo, lấy ra một tờ giấy đã ố. Trên đó là một chấm vàng rất to giữa một vùng bút chì đen, và bảy cái chấm bé xíu.
Người phóng viên về đất liền. Bài báo của anh hôm sau không có tấm ảnh nào của ông Khơi, chỉ in bức vẽ ấy, dưới ghi một dòng: “Có những người ta không biết tên, nhưng nhờ họ mà ta biết đường.”`,q:[
['Người phóng viên băn khoăn điều gì về công việc của ông Khơi?',.5,'Anh nghĩ công việc có thể vô nghĩa vì tàu nào cũng có máy định vị, ông lại làm một mình.'],
['Trong bức vẽ của đứa bé có những gì?',.5,'Một chấm vàng rất to giữa vùng bút chì đen (0,25) và bảy chấm bé xíu (0,25).'],
['Hình ảnh “chấm vàng rất to” và “bảy cái chấm bé xíu” có ý nghĩa gì?',1,'Chấm vàng là ngọn đèn, bảy chấm là bảy người trên thuyền (0,5). Ngọn đèn rất lớn trong lòng người được cứu; cho thấy giá trị của công việc thầm lặng (0,5).'],
['Em hiểu câu “Có những người ta không biết tên, nhưng nhờ họ mà ta biết đường” như thế nào?',1,'Nghĩa trong truyện: nhờ người gác đèn mà tàu biết đường (0,5). Nghĩa rộng: nhiều người lặng lẽ giúp cuộc sống của ta tốt đẹp, cần được trân trọng (0,5).'],
['Hãy kể tên một công việc thầm lặng quanh em và nói vì sao nó quan trọng. (5–7 dòng)',1,'Nêu đúng một công việc (0,25), giải thích (0,5), thái độ của bản thân (0,25).']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích vẻ đẹp của nhân vật ông Khơi.','Bền bỉ, trách nhiệm: đêm nào cũng leo một trăm hai mươi bậc. Khiêm nhường: không kể công, chỉ kể về bảy người. Giàu tình cảm: giữ bức vẽ. Nghệ thuật: đối thoại, chi tiết bức vẽ, nhân vật phóng viên làm nền.']},
{id:'vl8',loai:'văn bản nghị luận',t:'Nghe là một việc khó',p:`Người ta dạy trẻ con tập nói từ khi một tuổi, nhưng hầu như không ai dạy cách nghe. Có lẽ vì ai cũng nghĩ nghe là việc của cái tai, mà tai thì ai cũng có sẵn.
Thật ra, phần lớn thời gian chúng ta không nghe, chúng ta chỉ đợi đến lượt mình nói. Bạn vừa kể “Hôm qua tớ bị ngã xe”, ta đã chen vào “Tớ còn ngã đau hơn!”. Câu chuyện của bạn chưa kịp đứng dậy đã bị câu chuyện của ta nằm đè lên. Ta tưởng mình đang chia sẻ. Bạn thì chỉ thấy mình vừa bị cắt ngang.
Nghe thật sự là tạm cất câu chuyện của mình đi. Là hỏi thêm một câu: “Rồi sao nữa?”. Là chịu được vài giây im lặng mà không vội lấp đầy. Nhà nào cũng có người nói hay, nhưng khi buồn, người ta lại tìm đến người biết nghe.
Muốn thử, hôm nay bạn hãy làm một việc nhỏ: trong một cuộc trò chuyện, đừng bắt đầu câu nào bằng chữ “tớ”. Bạn sẽ ngạc nhiên vì điều đó khó đến thế nào, và người đối diện vui đến thế nào.`,q:[
['Vấn đề nghị luận của văn bản là gì?',.5,'Cách lắng nghe thật sự trong giao tiếp (việc biết lắng nghe).'],
['Theo tác giả, phần lớn thời gian chúng ta làm gì thay vì nghe?',.5,'Chỉ đợi đến lượt mình nói.'],
['Phân tích tác dụng của cách diễn đạt “Câu chuyện của bạn chưa kịp đứng dậy đã bị câu chuyện của ta nằm đè lên”.',1,'Nhân hoá câu chuyện như con người (0,25), gắn khéo với chuyện ngã xe (0,25). Tác dụng: hài hước, dễ hình dung sự vô ý khi ngắt lời, khiến người đọc tự nhìn lại (0,5).'],
['Vì sao tác giả cho rằng “khi buồn, người ta lại tìm đến người biết nghe”?',1,'Vì khi buồn người ta cần được thấu hiểu hơn là lời khuyên (0,5); người biết nghe tạo cảm giác tin cậy, được tôn trọng (0,5).'],
['Em có đồng ý rằng biết nghe khó hơn biết nói không? Vì sao? (5–7 dòng)',1,'Nêu ý kiến (0,25), lí lẽ (0,5), ví dụ (0,25).']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích nghệ thuật lập luận của tác giả trong văn bản.','Mở đầu bằng nghịch lí: dạy nói mà không dạy nghe. Nêu biểu hiện bằng ví dụ đời thường. Định nghĩa bằng điệp cấu trúc “Là...”. Kết bằng lời mời làm thử. Giọng gần gũi, dí dỏm; dẫn chứng quen thuộc.']},
{id:'vl9',loai:'văn bản thông tin',t:'Vì sao lá đổi màu',p:`Mỗi độ cuối năm, cây bàng, cây lộc vừng ở nhiều thành phố miền Bắc lại rực lên sắc đỏ, sắc vàng. Đó không phải là lúc lá “khoác áo mới”, mà là lúc lá cởi chiếc áo cũ ra.
Trong lá cây có nhiều chất màu. Chất diệp lục có màu xanh, giúp cây dùng ánh nắng để tạo ra thức ăn. Vì diệp lục rất nhiều nên nó che lấp các chất màu khác. Các chất màu vàng và cam thực ra vẫn nằm trong lá suốt mùa hè, chỉ là ta không nhìn thấy.
Khi trời lạnh và ngày ngắn lại, cây chuẩn bị nghỉ. Nó ngừng tạo diệp lục và thu hồi những chất có ích từ lá về thân, cành, rễ. Màu xanh nhạt dần, màu vàng lộ ra. Ở một số loài, lá còn tạo thêm chất màu đỏ. Cuối cùng, một lớp ngăn hình thành ở cuống, lá rụng xuống.
Rụng lá không phải là dấu hiệu cây yếu đi. Lá vừa thoát nước vừa cần được nuôi. Bỏ lá, cây giữ được nước và năng lượng qua những tháng khô lạnh. Lớp lá dưới gốc mục dần, trở thành thức ăn cho mùa xuân tới.`,q:[
['Văn bản cung cấp thông tin về hiện tượng gì?',.5,'Hiện tượng lá cây đổi màu và rụng khi trời lạnh.'],
['Theo văn bản, vì sao mùa hè ta không nhìn thấy các chất màu vàng và cam trong lá?',.5,'Vì diệp lục rất nhiều, màu xanh che lấp chúng.'],
['Thông tin trong đoạn thứ ba được trình bày theo cách nào? Nêu tác dụng.',1,'Theo trình tự thời gian kết hợp quan hệ nguyên nhân – kết quả (0,5). Giúp người đọc theo dõi từng bước, hiểu vì sao lá đổi màu (0,5).'],
['Em hiểu câu “đó là lúc lá cởi chiếc áo cũ ra” như thế nào?',1,'Lá không nhận thêm màu mới mà mất màu xanh nên màu vàng có sẵn lộ ra (0,75); cách nói hình ảnh, dễ nhớ (0,25).'],
['Từ cách cây rụng lá để qua mùa lạnh, em rút ra bài học gì cho bản thân? (5–7 dòng)',1,'Nêu bài học: biết dừng, biết buông bỏ điều không cần thiết để giữ sức (0,5), liên hệ cụ thể (0,5).']],
v:['Viết đoạn văn (khoảng 200 chữ) nêu suy nghĩ của em về ý nghĩa của việc biết nghỉ ngơi đúng lúc.','Giải thích nghỉ ngơi đúng lúc. Ý nghĩa: hồi phục sức khoẻ, làm việc hiệu quả, nhìn lại mình. Phân biệt với lười biếng. Liên hệ việc học. Có thể dẫn hình ảnh cái cây trong văn bản.']},
{id:'vl10',loai:'thơ tự do',t:'Bản đồ của bà',p:`Bà chưa đi đâu xa
ngoài cái chợ đầu làng
nhưng bà có một tấm bản đồ

Phía đông là vườn cải
nơi mặt trời mọc từ những bông vàng
phía tây có con ngõ
hoàng hôn dắt trâu về

Phía bắc là gió
bà lấy mo cau chặn cửa
phía nam là các con
mỗi đứa một thành phố
bà không nhớ tên
chỉ nhớ đứa nào hay ho, đứa nào sợ sấm

Tết này con về
bà trải tấm bản đồ trên mặt chiếu
hoá ra chính giữa
là mâm cơm.`,q:[
['Nêu dấu hiệu cho biết bài thơ viết theo thể thơ tự do.',.5,'Số chữ trong các dòng không đều (0,25), khổ thơ dài ngắn khác nhau, không bắt buộc gieo vần (0,25).'],
['Theo bài thơ, bốn phía trên “tấm bản đồ” của bà có những gì?',.5,'Đông: vườn cải; tây: con ngõ; bắc: gió; nam: các con. Đủ bốn ý 0,5; đủ hai ý 0,25.'],
['Phân tích tác dụng của biện pháp nhân hoá trong câu thơ “hoàng hôn dắt trâu về”.',1,'Hoàng hôn được tả như người chăn trâu (0,25). Gợi cảnh chiều quê thanh bình, gần gũi (0,5); cho thấy cái nhìn trìu mến của người viết (0,25).'],
['Vì sao bà “không nhớ tên” các thành phố mà “chỉ nhớ đứa nào hay ho, đứa nào sợ sấm”?',1,'Với bà, điều quan trọng là con chứ không phải nơi con ở (0,5); cho thấy tình thương cụ thể, bền bỉ của bà (0,5).'],
['Hình ảnh mâm cơm ở chính giữa tấm bản đồ gợi cho em suy nghĩ gì về gia đình? (5–7 dòng)',1,'Mâm cơm là trung tâm, nơi sum họp (0,5); suy nghĩ, việc làm của bản thân (0,5).']],
v:['Viết đoạn văn (khoảng 200 chữ) phân tích hình ảnh “tấm bản đồ” trong bài thơ.','Bản đồ không vẽ trên giấy mà vẽ bằng những thứ thân thuộc: vườn, ngõ, gió, con cái. Thế giới của bà nhỏ mà ấm. Trung tâm là mâm cơm: gia đình. Nghệ thuật: ẩn dụ xuyên suốt, nhân hoá, kết bất ngờ.']}];
/* Vấn đề nghị luận xã hội: [đề, dàn ý chấm] */
const VAN_XH=[
['nhiều bạn trẻ mất kết nối với người thân ngay trong chính ngôi nhà của mình','Biểu hiện: mỗi người một màn hình, bữa cơm vội. Nguyên nhân. Hậu quả. Giải pháp: giờ không điện thoại, cùng làm việc nhà, chủ động hỏi chuyện.'],
['học sinh ngại đặt câu hỏi khi chưa hiểu bài','Biểu hiện, nguyên nhân (sợ sai, sợ bị cười). Hậu quả. Giải pháp: chuẩn bị câu hỏi trước, hỏi bạn, hỏi sau giờ, lớp học tôn trọng câu hỏi.'],
['nhiều học sinh trì hoãn việc học đến phút cuối','Biểu hiện, nguyên nhân (việc quá to, bị phân tâm). Hậu quả. Giải pháp: chia nhỏ việc, bắt đầu bằng năm phút, đặt mốc, cất điện thoại.'],
['một bộ phận học sinh làm việc cẩu thả, chỉ cần cho xong','Biểu hiện, nguyên nhân. Hậu quả: mất điểm oan, thành thói quen. Giải pháp: dành thời gian soát lại, tự đặt chuẩn, ghi lại lỗi hay gặp.'],
['nhiều bạn trẻ dễ bỏ cuộc khi gặp thất bại đầu tiên','Biểu hiện, nguyên nhân. Hậu quả. Giải pháp: nhìn lại lỗi, đặt mục tiêu vừa sức, tìm người đồng hành, thử lại theo cách khác.'],
['bình luận thiếu thiện chí trên mạng xã hội','Biểu hiện, nguyên nhân (ẩn danh, bốc đồng). Hậu quả với người bị hại và chính mình. Giải pháp: dừng lại trước khi đăng, báo cáo, học cách phản biện văn minh.'],
['học sinh ít đọc sách','Biểu hiện, nguyên nhân. Hậu quả. Giải pháp: chọn sách mình thích, đọc mười phút mỗi ngày, câu lạc bộ, tủ sách lớp.'],
['nhiều bạn thức khuya, thiếu ngủ kéo dài','Biểu hiện, nguyên nhân. Hậu quả với sức khoẻ và trí nhớ. Giải pháp: giờ ngủ cố định, để điện thoại ngoài phòng, sắp lại việc học.'],
['rác thải nhựa ở trường học','Biểu hiện, nguyên nhân. Hậu quả. Giải pháp: mang bình nước, căng tin đổi đồ dùng, phân loại rác, phân công trực.'],
['áp lực điểm số khiến nhiều học sinh lo âu','Biểu hiện, nguyên nhân từ bản thân, gia đình. Hậu quả. Giải pháp: đặt mục tiêu theo tiến bộ, chia sẻ, học có kế hoạch, gia đình lắng nghe.'],
['nhiều bạn trẻ mua sắm theo phong trào, không theo nhu cầu','Biểu hiện, nguyên nhân (quảng cáo, sợ thua bạn). Hậu quả. Giải pháp: chờ một ngày trước khi mua, lập danh sách, ghi chép chi tiêu.'],
['học sinh thiếu kĩ năng làm việc nhóm','Biểu hiện: người làm hết, người ngồi chơi. Nguyên nhân. Hậu quả. Giải pháp: chia việc rõ, đặt mốc, góp ý thẳng mà tôn trọng.'],
['nhiều bạn ngại làm việc nhà','Biểu hiện, nguyên nhân. Hậu quả: phụ thuộc, bố mẹ vất vả. Giải pháp: nhận một việc cố định, làm cùng nhau, bố mẹ tin và giao việc.'],
['thói quen đi trễ, không giữ giờ hẹn','Biểu hiện, nguyên nhân. Hậu quả: mất lòng tin. Giải pháp: chuẩn bị từ tối trước, tính dư mười phút, báo sớm khi trễ.'],
['học sinh ít vận động','Biểu hiện, nguyên nhân. Hậu quả với sức khoẻ. Giải pháp: đi bộ tới trường, chọn môn mình thích, rủ bạn, nghỉ giữa giờ học.'],
['tin giả lan truyền nhanh trong giới trẻ','Biểu hiện, nguyên nhân. Hậu quả. Giải pháp: kiểm tra nguồn, đọc hết bài trước khi chia sẻ, hỏi người có chuyên môn.'],
['nhiều bạn trẻ thờ ơ với di sản, nghề truyền thống của quê hương','Biểu hiện, nguyên nhân. Hậu quả. Giải pháp: trải nghiệm làng nghề, kể lại bằng video, đưa vào hoạt động lớp.'],
['học sinh lúng túng khi chọn hướng đi sau lớp 9','Biểu hiện, nguyên nhân. Hậu quả của chọn theo bạn. Giải pháp: tìm hiểu bản thân, hỏi người trong nghề, thử việc nhỏ, bàn với gia đình.'],
['bạn bè cô lập một người trong lớp','Biểu hiện, nguyên nhân. Hậu quả. Giải pháp: không hùa theo, chủ động bắt chuyện, báo thầy cô, hoạt động chung.'],
['nhiều học sinh phụ thuộc vào lời giải có sẵn','Biểu hiện, nguyên nhân. Hậu quả: không tự làm được khi thi. Giải pháp: tự làm trước mười lăm phút, chỉ xem gợi ý, làm lại bài sau vài ngày.']];
const DOAN_BAREM=[['Hình thức đoạn văn, dung lượng khoảng 200 chữ',.25],['Xác định đúng vấn đề cần viết',.25],['Triển khai ý, có dẫn chứng từ văn bản và phân tích',1],['Chính tả, dùng từ, ngữ pháp',.25],['Cách diễn đạt riêng, sáng tạo',.25]];
const BAI_BAREM=[['Bố cục đủ mở bài, thân bài, kết bài',.25],['Xác định đúng vấn đề nghị luận',.5],['Thực trạng, nguyên nhân, hậu quả, có dẫn chứng',1],['Giải pháp cụ thể: ai làm, làm thế nào, vì sao khả thi',1.25],['Phản biện ý kiến trái chiều hoặc liên hệ bản thân',.25],['Chính tả, dùng từ, ngữ pháp',.25],['Cách diễn đạt riêng, sáng tạo',.5]];
const raDeVan=(o={})=>{const gan=o.gan||[],chon=(ds,k)=>{const lau=ds.map((x,i)=>[gan.lastIndexOf(k+i),i]).sort((a,b)=>a[0]-b[0]||Math.random()-.5).slice(0,Math.ceil(ds.length/2));return DH(lau)[1]};const i=chon(VAN_LIEU,'vl.'),j=chon(VAN_XH,'xh.'),v=VAN_LIEU[i],[xh,dan]=VAN_XH[j];
 const y=[...v.q.map(([q,d,a],n)=>({y:'1.'+(n+1),d,q,a})),...DOAN_BAREM.map(([a,d],n)=>({y:'2.1'+'abcde'[n],d,a})),...BAI_BAREM.map(([a,d],n)=>({y:'2.2'+'abcdefg'[n],d,a}))];
 const de=`PHẦN I. ĐỌC HIỂU (4 điểm)\nĐọc văn bản sau và trả lời câu hỏi.\n\n${v.t.toUpperCase()}\n${v.p}\n\n${v.q.map(([q,d],n)=>`Câu ${n+1} (${F(d)} điểm). ${q}`).join('\n')}\n\nPHẦN II. VIẾT (6 điểm)\nCâu 1 (2 điểm). ${v.v[0]}\nCâu 2 (4 điểm). Hiện nay, tình trạng ${xh} đang được nhiều người quan tâm. Hãy viết bài văn nghị luận (khoảng 400 chữ) đề xuất giải pháp cho vấn đề trên.`;
 const giai=`PHẦN I. ĐỌC HIỂU\n${v.q.map(([,d,a],n)=>`Câu ${n+1} (${F(d)} điểm). ${a}`).join('\n')}\n\nPHẦN II. VIẾT\nCâu 1. Ý chính: ${v.v[1]}\nThang điểm: ${DOAN_BAREM.map(([a,d])=>`${a} ${F(d)}`).join('; ')}.\nCâu 2. Dàn ý: ${dan}\nThang điểm: ${BAI_BAREM.map(([a,d])=>`${a} ${F(d)}`).join('; ')}.`;
 return{t:v.t,de,giai,y,diem:10,phut:120,dung:['vl.'+i,'xh.'+j],lieu:v.id}};
const baremVan=D=>D.y.map(y=>({y:y.y,d:y.d,t:/^1/.test(y.y)?'v_doc':'v_viet',nd:(y.q?phang(y.q)+' → ':'')+phang(y.a)}));
/* Bậc thang viết: 5–7 câu, rồi đoạn 200 chữ, rồi bài 400 chữ. Mỗi bậc lấy vấn đề từ kho trên nên không lặp */
const NGAN=[['Tả một góc bàn học của em','có một phép so sánh'],['Kể một lần em giúp người khác mà không nói ra','có một câu ghép'],['Nêu cảm nghĩ về một câu nói em nhớ mãi','dẫn câu nói đó theo cách trực tiếp'],['Tả tiếng mưa trên một mái nhà em từng ở','có một phép nhân hoá'],['Giải thích vì sao nên đọc kĩ đề trước khi làm bài','có một dẫn chứng của chính em'],['Kể lại một lần em sửa được đồ vật bị hỏng','các câu nối nhau bằng từ chỉ thời gian'],['Nêu một thói quen em muốn bỏ và cách bỏ','có một câu hỏi tu từ'],['Tả một người bán hàng ở gần nhà em','có hai chi tiết về đôi tay'],['Nêu suy nghĩ về việc xin lỗi','có một câu rút gọn'],['Kể một điều em học được từ một trò chơi','có một câu mở nêu rõ ý chính'],['Tả con đường tới trường vào ngày cuối tuần','có một phép đối lập'],['Nêu cảm nghĩ về một món ăn của gia đình','có một chi tiết gợi mùi vị'],['Giải thích vì sao thất bại cũng có ích','có một ví dụ cụ thể'],['Tả phút cuối cùng của một trận đấu em xem','câu ngắn, nhịp nhanh']];
VAN_DOAN.push(...NGAN.map(([a,b],i)=>({id:'vn4'+i,t:'Đoạn ngắn',q:`Viết đoạn văn 5–7 câu: ${a}. Yêu cầu: ${b}. Gạch chân chỗ thể hiện yêu cầu đó.`,y:['Câu đầu nói rõ mình viết về cái gì','Ba, bốn câu sau có chi tiết thật, đừng nói chung chung','Câu cuối chốt lại một ý']})));
VAN_BAI.push(...VAN_LIEU.map(v=>({id:'vb4'+v.id,t:'Đoạn văn 200 chữ: '+v.t,q:`${v.p}\n\n${v.v[0].replace(' ở phần Đọc hiểu','').replace('trong văn bản','ở văn bản trên')}`,y:v.v[1].split('. ').map(x=>x.replace(/\.$/,'')).filter(Boolean),loai:'doan200'})),...VAN_XH.map(([a,b],i)=>({id:'vb5'+i,t:'Bài văn 400 chữ',q:`Hiện nay, tình trạng ${a} đang được nhiều người quan tâm. Viết bài văn nghị luận (khoảng 400 chữ) đề xuất giải pháp cho vấn đề trên.`,y:['Mở bài: nêu vấn đề và ý kiến của ông',...b.split('. ').map(x=>x.replace(/\.$/,'')).filter(Boolean),'Kết bài: một việc chính ông làm được ngay'],loai:'bai400'})));
