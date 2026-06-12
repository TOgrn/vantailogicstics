// JavaScript Document
let orderCount = 0;

        function addOrder() {
            orderCount++;
            document.getElementById("orderCount").innerHTML = orderCount;
            alert("Đã thêm tuyến đường vào danh sách yêu cầu tư vấn thành công!");
        }

        function login() {
            let user = document.getElementById("login-user").value;
            let pass = document.getElementById("login-pass").value;

            if (user == "" || pass == "") {
                alert("Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu hệ thống!");
            } else {
                alert("Đăng nhập hệ thống Tracking thành công! Chào mừng đối tác " + user + ".");
            }
        }

        function register(event) {
            event.preventDefault(); 
            let user = document.getElementById("reg-user").value;
            let route = document.getElementById("reg-city").value;
            
            alert("Chúc mừng đối tác '" + user + "' đã gửi yêu cầu báo giá cho tuyến '" + route + "' thành công! Hệ thống sẽ liên hệ lại trong 5 phút.");
            document.getElementById("registerForm").reset();
        }

        function goServices() {
            document.getElementById("sea-freight").scrollIntoView({ behavior: "smooth" });
        }

        function gotoBooking() {
            document.getElementById("booking-section").scrollIntoView({ behavior: "smooth" });
        }
// KỊCH BẢN TƯ VẤN CHUYÊN SÂU & ĐẦY ĐỦ CHO TRONGDTRAI LOGISTICS
function getBotReply(userText) {
    let text = userText.toLowerCase();

    // 1. TƯ VẤN VỀ GIÁ CẢ / CHI PHÍ / CƯỚC PHÍ
    if (text.includes("giá") || text.includes("chi phí") || text.includes("bao nhiêu") || text.includes("cước") || text.includes("bảng giá")) {
        return "💰 <b>THÔNG TIN VỀ CƯỚC PHÍ VẬN CHUYỂN UY TÍN:</b><br><br>" +
               "Hiện tại, cước phí chính xác sẽ phụ thuộc vào <b>Trọng lượng, Kích thước (CBM), Tuyến đường</b> và <b>Phương thức vận chuyển</b>. Tuy nhiên, Anh/Chị có thể tham khảo khung giá sàn cơ bản bên em:<br>" +
               "• 🚢 <b>Đường biển (LCL - Hàng lẻ):</b> Dao động từ <b>$15 - $45 / CBM</b> (khối) tùy cảng đến (Áp dụng mạnh cho tuyến Trung Quốc, Mỹ, EU).<br>" +
               "• ✈️ <b>Đường hàng không:</b> Chỉ từ <b>$3.5 - $7.5 / kg</b> tùy vào phân khúc trọng lượng (Hàng càng nặng giá càng ưu đãi).<br>" +
               "• 🚛 <b>Đường bộ Bắc - Nam:</b> Khoảng <b>2,000đ - 3,500đ / kg</b> hoặc tính theo mét xe đối với hàng cồng kềnh.<br><br>" +
               "⚠️ <i>Lưu ý:</i> Giá trên chưa bao gồm phụ phí bến bãi (Local Charges) và thuế VAT. Để nhận báo giá chính xác kèm <b>chiết khấu 10%</b> cho đơn hàng đầu tiên, Anh/Chị vui lòng điền thông tin vào form <b>'Yêu Cầu Báo Giá'</b> ở bên dưới, hệ thống sẽ gửi file PDF báo giá chi tiết qua Zalo/Email cho mình sau 3 - 5 phút ạ!";
    }
    
    // 2. TƯ VẤN SÂU VỀ VẬN TẢI ĐƯỜNG BIỂN
    if (text.includes("biển") || text.includes("fcl") || text.includes("lcl") || text.includes("tàu") || text.includes("cảng")) {
        return "🚢 <b>DỊCH VỤ VẬN TẢI ĐƯỜNG BIỂN QUỐC TẾ (FCL/LCL):</b><br><br>" +
               "Trongdtrai Logistics đang là đối tác chiến lược của các hãng tàu lớn (ONE, Maersk, Cosco, CMA CGM), cam kết luôn có code giá tốt và giữ được slot/vỏ container kể cả trong mùa cao điểm.<br><br>" +
               "<b>Các dịch vụ thế mạnh bao gồm:</b><br>" +
               "• <b>Hàng nguyên container (FCL):</b> Cung cấp các loại container tiêu chuẩn 20ft, 40ft, 40HC và container lạnh (RF) cho hàng nông sản.<br>" +
               "• <b>Hàng lẻ ghép container (LCL):</b> Gom hàng tại kho CFS của chúng tôi, giúp tiết kiệm chi phí tối đa cho các kiện hàng từ 1 CBM.<br>" +
               "• <b>Tuyến đường chính:</b> Chuyên tuyến Hải Phòng/Cát Lái đi các cảng lớn như Los Angeles, New York, Hamburg, Thượng Hải, Tokyo, Singapore...<br>" +
               "• <b>Thời gian vận chuyển dự kiến:</b> Tuyến Châu Á (3 - 7 ngày), Tuyến Mỹ/Âu (21 - 35 ngày).<br><br>" +
               "Anh/Chị có thể để lại thông tin Cảng đi - Cảng đến để em báo lịch tàu chạy gần nhất ạ!";
    }

    // 3. TƯ VẤN SÂU VỀ VẬN TẢI HÀNG KHÔNG
    if (text.includes("bay") || text.includes("hàng không") || text.includes("air") || text.includes("máy bay")) {
        return "✈️ <b>DỊCH VỤ VẬN TẢI HÀNG KHÔNG HỎA TỐC (AIR FREIGHT):</b><br><br>" +
               "If hàng hóa của Anh/Chị cần đi gấp, có giá trị cao hoặc là linh kiện điện tử nhạy cảm, dịch vụ Air Freight của chúng tôi là giải pháp hoàn hảo nhất.<br><br>" +
               "<b>Ưu điểm vượt trội:</b><br>" +
               "• <b>Tốc độ tối đa:</b> Thời gian vận chuyển nội Á chỉ từ <b>24h - 48h</b>, đi các tuyến Mỹ, Châu Âu chỉ từ <b>3 - 5 ngày</b> làm việc.<br>" +
               "• <b>Dịch vụ trọn gói (Door-to-Door):</b> Lấy hàng tận nơi từ kho người gửi và giao tận tay người nhận.<br>" +
               "• <b>An toàn tuyệt đối:</b> Tỷ lệ rủi ro mất mát cực thấp, quy trình kiểm soát bốc xếp nghiêm ngặt.<br>" +
               "• Hỗ trợ khai báo tờ khai hải quan sân bay (Tân Sơn Nhất, Nội Bài) hỏa tốc để hàng lên chuyến sớm nhất.<br><br>" +
               "Mặt hàng của mình là mặt hàng gì và cần bay đến quốc gia nào để em kiểm tra tải bay hôm nay giúp mình nhé?";
    }

    // 4. TƯ VẤN SÂU VỀ VẬN TẢI ĐƯỜNG BỘ & NỘI ĐỊA
    if (text.includes("bộ") || text.includes("xe tải") || text.includes("nội địa") || text.includes("bắc nam") || text.includes("đầu kéo")) {
        return "CN <b>VẬN TẢI ĐƯỜNG BỘ & PHÂN PHỐI NỘI ĐỊA:</b><br><br>" +
               "Trongdtrai Logistics sở hữu đội xe tải và xe đầu kéo hùng hậu, đa dạng tải trọng từ 1.5 tấn, 5 tấn, 8 tấn cho đến các dòng xe container 3 trục chuyên dụng.<br><br>" +
               "<b>Năng lực vận chuyển:</b><br>" +
               "• <b>Tuyến trục Bắc - Nam:</b> Lịch trình xe chạy cố định 3 chuyến/ngày xuất phát từ TP.HCM đi Hà Nội và ngược lại. Thời gian vận chuyển toàn tuyến từ <b>60h - 72h</b>.<br>" +
               "• <b>Vận chuyển vùng ven:</b> Phục vụ kéo vỏ container từ các cảng (Cát Lái, Cái Mép) về các khu công nghiệp tại <b>Đồng Nai, Bình Dương, Vũng Tàu, Long An</b> với chi phí cực tốt.<br>" +
               "• <b>Hàng quá khổ, quá tải (Siêu trường siêu trọng):</b> Có đội xe rơ-moóc lùn chuyên chở máy móc công nghiệp nặng.<br><br>" +
               "Hàng của mình cần vận chuyển từ khu vực nào và giao về đâu vậy ạ?";
    }

    // 5. TƯ VẤN VỀ THỦ TỤC HẢI QUAN / CHỨNG TỪ / THÔNG QUAN
    if (text.includes("hải quan") || text.includes("thủ tục") || text.includes("thông quan") || text.includes("giấy tờ") || text.includes("chứng từ")) {
        return "📝 <b>DỊCH VỤ KHAI BÁO HẢI QUAN & THỦ TỤC XUẤT NHẬP KHẨU:</b><br><br>" +
               "Chúng tôi không chỉ vận chuyển mà còn hỗ trợ doanh nghiệp giải quyết triệt để các bài toán rắc rối về chứng từ pháp lý nhằm tránh tình trạng giam hàng tại cảng.<br><br>" +
               "<b>Phạm vi dịch vụ hỗ trợ:</b><br>" +
               "• Khai báo hải quan điện tử qua phần mềm ECUS/VNACCS cho tất cả các loại hình (Kinh doanh, Gia công, Sản xuất xuất khẩu, Phi mậu dịch...).<br>" +
               "• Hỗ trợ xin các loại giấy phép chuyên ngành: Kiểm tra chất lượng, Đăng kiểm, Kiểm dịch thực vật/động vật, Xin cấp chứng nhận xuất xứ hàng hóa (C/O Form E, Form D, Form AK, Form EUR.1...) giúp doanh nghiệp được <b>hưởng thuế suất ưu đãi 0%</b>.<br>" +
               "• Tư vấn áp mã HS Code chính xác để tối ưu hóa số thuế phải nộp một cách hợp pháp.<br><br>" +
               "Nếu Anh/Chị đang gặp vướng mắc về thủ tục nhập khẩu mặt hàng cụ thể, hãy cho em biết tên hàng để đội ngũ chuyên viên chứng từ tư vấn miễn phí cho mình nha!";
    }

    // 6. CÁC CÂU HỎI VỀ LIÊN HỆ / THÔNG TIN CÔNG TY
    if (text.includes("liên hệ") || text.includes("sđt") || text.includes("hotline") || text.includes("địa chỉ") || text.includes("văn phòng") || text.includes("thông tin")) {
        return "📞 <b>THÔNG TIN LIÊN HỆ CHÍNH THỨC TRONGDTRAI LOGISTICS:</b><br><br>" +
               "Để kết nối trực tiếp với nhân viên quản lý tuyến và nhận tư vấn trực tiếp, Anh/Chị có thể tương tác qua các kênh sau:<br>" +
               "• 🏢 <b>Trụ sở chính:</b> 123 Đường Paster, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh.<br>" +
               "• 📞 <b>Hotline hỗ trợ (24/7):</b> <b>2000 XXXX</b> (Nhánh 1: Tư vấn báo giá | Nhánh 2: Hỗ trợ thủ tục Hải Quan).<br>" +
               "• ✉️ <b>Email tiếp nhận thông tin:</b> info@trongdtrailogistics.com<br><br>" +
               "Anh/Chị cũng có thể bấm trực tiếp vào mục <b>'Hệ Thống'</b> ở thanh menu góc trên để theo dõi trạng thái lộ trình (Tracking) đơn hàng của mình theo thời gian thực.";
    }

    // 7. LỜI CHÀO BAN ĐẦU
    if (text.includes("chào") || text.includes("hi") || text.includes("hello") || text.includes("bắt đầu")) {
        return "👋 <b>Chào mừng Anh/Chị đến với Trongdtrai Logistics!</b><br><br>" +
               "Em là trợ lý ảo phụ trách tư vấn dịch vụ Logistics toàn cầu của công ty. Để tiết kiệm thời gian cho mình, Anh/Chị quan tâm đến nội dung nào bên dưới, cứ gõ từ khóa vào ô chat nhé:<br>" +
               "1. 💰 <b>Giá cả / Cước phí</b> (Gõ: 'Báo giá')<br>" +
               "2. 🚢 <b>Vận tải đường biển</b> (Gõ: 'Đường biển')<br>" +
               "3. ✈️ <b>Vận tải hàng không</b> (Gõ: 'Đường bay')<br>" +
               "4. 🚛 <b>Vận tải nội địa Bắc Nam</b> (Gõ: 'Đường bộ')<br>" +
               "5. 📝 <b>Thủ tục Hải quan, CO, Giấy phép</b> (Gõ: 'Hải quan')<br><br>" +
               "Rất vui được đồng hành cùng chuỗi cung ứng của Anh/Chị!";
    }

    // 8. PHẢN HỒI MẶC ĐỊNH KHI KHÔNG KHỚP TỪ KHÓA
    return "🤖 <b>Yêu cầu của Anh/Chị đã được ghi nhận!</b><br><br>" +
           "Do câu hỏi mang tính chất chuyên ngành chuyên sâu, trợ lý ảo chưa thể phân tích chi tiết ngay lập tức.<br><br>" +
           "Tuy nhiên, Anh/Chị đừng lo lắng! Anh/Chị có thể:<br>" +
           "1. Kéo xuống mục <b>'Yêu Cầu Báo Giá'</b> bên dưới để điền nhanh thông tin hàng hóa.<br>" +
           "2. Hoặc để lại <b>Số điện thoại / Số Zalo</b> ngay tại ô chat này.<br><br>" +
           "Đội ngũ chuyên viên Kinh doanh (Sale Logistics) của bên em sẽ chủ động gọi lại hỗ trợ chi tiết kèm phương án vận chuyển tối ưu chi phí nhất cho mình trong vòng 5 phút ạ!";
}
// Các hàm cũ của bạn (Giữ nguyên)
function hamCuCuaBan() {
    // ... code cũ của bạn ...
} // <--- Phải dán sau dấu ngoặc đóng này

// ==========================================
// CÁC HÀM CHATBOT (DÁN Ở ĐÂY)
// ==========================================
function toggleChat() {
    let chatBox = document.getElementById("chatBox");
    if (chatBox.style.display === "none" || chatBox.style.display === "") {
        chatBox.style.display = "flex";
    } else {
        chatBox.style.display = "none";
    }
}

function checkEnter(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

function sendMessage() {
    let input = document.getElementById("chatInput");
    let messageText = input.value.trim();
    if (messageText === "") return;

    appendMessage(messageText, "user-message");
    input.value = ""; 

    let chatMessages = document.getElementById("chatMessages");
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        let reply = getBotReply(messageText);
        appendMessage(reply, "bot-message");
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 600);
}

function appendMessage(text, className) {
    let msgDiv = document.createElement("div");
    msgDiv.className = "message " + className;
    msgDiv.innerHTML = text;
    document.getElementById("chatMessages").appendChild(msgDiv);
}

function getBotReply(userText) {
    let text = userText.toLowerCase();
    if (text.includes("giá")) {
        return "Cước đường biển từ $15-$45/CBM, đường bộ từ 2000đ/kg ạ.";
    }
    // ... các đoạn if tiếp theo ...
    return "Cảm ơn bạn, vui lòng để lại SĐT để được tư vấn nhé!";
}
// CẬP NHẬT LẠI HÀM NÀY TRONG FILE TAITRANG.JS CỦA BẠN
function getBotReply(userText) {
    // Tự động chuyển toàn bộ tin nhắn khách gõ thành chữ thường để so sánh chính xác
    let text = userText.toLowerCase().trim();

    // 1. TƯ VẤN VỀ GIÁ CẢ / CHI PHÍ / CƯỚC PHÍ
    if (text.includes("giá") || text.includes("chi phí") || text.includes("bao nhiêu") || text.includes("cước") || text.includes("bảng giá") || text.includes("cc")) {
        return "💰 <b>THÔNG TIN VỀ CƯỚC PHÍ VẬN CHUYỂN UY TÍN:</b><br><br>" +
               "Hiện tại, cước phí chính xác sẽ phụ thuộc vào <b>Trọng lượng, Kích thước (CBM), Tuyến đường</b> và <b>Phương thức vận chuyển</b>. Tuy nhiên, Anh/Chị có thể tham khảo khung giá sàn cơ bản bên em:<br>" +
               "• 🚢 <b>Đường biển (LCL - Hàng lẻ):</b> Dao động từ <b>$15 - $45 / CBM</b> tùy cảng đến (Áp dụng mạnh cho tuyến Trung Quốc, Mỹ, EU).<br>" +
               "• ✈️ <b>Đường hàng không:</b> Chỉ từ <b>$3.5 - $7.5 / kg</b> tùy vào phân khúc trọng lượng.<br>" +
               "• 🚛 <b>Đường bộ Bắc - Nam:</b> Khoảng <b>2,000đ - 3,500đ / kg</b> hoặc tính theo mét xe.<br><br>" +
               "⚠️ Để nhận báo giá chính xác kèm <b>chiết khấu 10%</b> cho đơn hàng đầu tiên, Anh/Chị vui lòng điền thông tin vào form <b>'Yêu Cầu Báo Giá'</b> ở bên dưới, hệ thống sẽ gửi file PDF báo giá chi tiết qua Zalo/Email cho mình sau 3 - 5 phút ạ!";
    }
    
    // 2. TƯ VẤN SÂU VỀ VẬN TẢI ĐƯỜNG BIỂN
    if (text.includes("biển") || text.includes("fcl") || text.includes("lcl") || text.includes("tàu") || text.includes("cảng")) {
        return "🚢 <b>DỊCH VỤ VẬN TẢI ĐƯỜNG BIỂN QUỐC TẾ (FCL/LCL):</b><br><br>" +
               "Trongdtrai Logistics đang là đối tác chiến lược của các hãng tàu lớn (ONE, Maersk, Cosco), cam kết luôn giữ được slot/vỏ container kể cả trong mùa cao điểm.<br><br>" +
               "• <b>Hàng nguyên container (FCL):</b> Cung cấp các loại container tiêu chuẩn 20ft, 40ft, 40HC và container lạnh.<br>" +
               "• <b>Hàng lẻ ghép container (LCL):</b> Gom hàng tại kho CFS giúp tiết kiệm chi phí tối đa cho các kiện hàng từ 1 CBM.<br>" +
               "• <b>Thời gian vận chuyển dự kiến:</b> Tuyến Châu Á (3 - 7 ngày), Tuyến Mỹ/Âu (21 - 35 ngày).";
    }

    // 3. TƯ VẤN SÂU VỀ VẬN TẢI HÀNG KHÔNG
    if (text.includes("bay") || text.includes("hàng không") || text.includes("air") || text.includes("máy bay")) {
        return "✈️ <b>DỊCH VỤ VẬN TẢI HÀNG KHÔNG HỎA TỐC (AIR FREIGHT):</b><br><br>" +
               "• <b>Tốc độ tối đa:</b> Thời gian vận chuyển nội Á chỉ từ <b>24h - 48h</b>, đi các tuyến Mỹ, Châu Âu chỉ từ <b>3 - 5 ngày</b> làm việc.<br>" +
               "• <b>Dịch vụ trọn gói (Door-to-Door):</b> Lấy hàng tận nơi từ kho người gửi và giao tận tay người nhận.<br>" +
               "• Hỗ trợ khai báo tờ khai hải quan sân bay (Tân Sơn Nhất, Nội Bài) hỏa tốc để hàng lên chuyến sớm nhất.";
    }

    // 4. TƯ VẤN SÂU VỀ VẬN TẢI ĐƯỜNG BỘ & NỘI ĐỊA
    if (text.includes("bộ") || text.includes("xe tải") || text.includes("nội địa") || text.includes("bắc nam") || text.includes("đầu kéo")) {
        return "🚛 <b>VẬN TẢI ĐƯỜNG BỘ & PHÂN PHỐI NỘI ĐỊA:</b><br><br>" +
               "• <b>Tuyến trục Bắc - Nam:</b> Lịch trình xe chạy cố định 3 chuyến/ngày xuất phát từ TP.HCM đi Hà Nội và ngược lại. Thời gian vận chuyển toàn tuyến từ <b>60h - 72h</b>.<br>" +
               "• <b>Vận chuyển vùng ven:</b> Phục vụ kéo vỏ container từ các cảng (Cát Lái, Cái Mép) về các khu công nghiệp tại <b>Đồng Nai, Bình Dương, Vũng Tàu, Long An</b> với chi phí cực tốt.";
    }

    // 5. TƯ VẤN VỀ THỦ TỤC HẢI QUAN / CHỨNG TỪ / THÔNG QUAN
    if (text.includes("hải quan") || text.includes("thủ tục") || text.includes("thông quan") || text.includes("giấy tờ") || text.includes("chứng từ")) {
        return "📝 <b>DỊCH VỤ KHAI BÁO HẢI QUAN & THỦ TỤC XUẤT NHẬP KHẨU:</b><br><br>" +
               "• Khai báo hải quan điện tử qua phần mềm ECUS/VNACCS cho tất cả các loại hình (Kinh doanh, Gia công, SXXK...).<br>" +
               "• Hỗ trợ xin các loại giấy phép chuyên ngành: Kiểm tra chất lượng, Đăng kiểm, Xin cấp chứng nhận xuất xứ hàng hóa (C/O Form E, Form D...) giúp doanh nghiệp được <b>hưởng thuế suất ưu đãi 0%</b>.<br>" +
               "• Tư vấn áp mã HS Code chính xác để tối ưu hóa số thuế phải nộp.";
    }

    // 6. CÁC CÂU HỎI VỀ LIÊN HỆ / THÔNG TIN CÔNG TY
    if (text.includes("liên hệ") || text.includes("sđt") || text.includes("hotline") || text.includes("địa chỉ") || text.includes("văn phòng")) {
        return "📞 <b>THÔNG TIN LIÊN HỆ CHÍNH THỨC TRONGDTRAI LOGISTICS:</b><br><br>" +
               "• 🏢 <b>Trụ sở chính:</b> 123 Đường Paster, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh.<br>" +
               "• 📞 <b>Hotline hỗ trợ (24/7):</b> <b>2000 XXXX</b>.<br>" +
               "• ✉️ <b>Email tiếp nhận thông tin:</b> info@trongdtrailogistics.com";
    }

    // 7. LỜI CHÀO BAN ĐẦU
    if (text.includes("chào") || text.includes("hi") || text.includes("hello")) {
        return "👋 <b>Chào mừng Anh/Chị đến với Trongdtrai Logistics!</b><br><br>" +
               "Em là trợ lý ảo phụ trách tư vấn dịch vụ. Anh/Chị quan tâm đến nội dung nào bên dưới, cứ gõ từ khóa vào ô chat nhé:<br>" +
               "1. 💰 Báo giá (Gõ: 'Báo giá')<br>" +
               "2. 🚢 Đường biển (Gõ: 'Đường biển')<br>" +
               "3. ✈️ Đường bay (Gõ: 'Đường bay')<br>" +
               "4. 🚛 Đường bộ (Gõ: 'Đường bộ')<br>" +
               "5. 📝 Hải quan (Gõ: 'Hải quan')";
    }

    // 8. PHẢN HỒI MẶC ĐỊNH KHI KHÔNG KHỚP TỪ KHÓA
    return "🤖 <b>Yêu cầu của Anh/Chị đã được ghi nhận!</b><br><br>" +
           "Do câu hỏi mang tính chất chuyên sâu, trợ lý ảo chưa thể phân tích chi tiết ngay lập tức.<br><br>" +
           "Anh/Chị có thể để lại <b>Số điện thoại / Số Zalo</b> ngay tại ô chat này hoặc điền form báo giá bên dưới, nhân viên kinh doanh của Trongdtrai Logistics sẽ gọi lại tư vấn trực tiếp cho mình sau 5 phút ạ!";
}
<script>
        function showService(type, element) {
            // B? m�u cam ? n�t cu, th�m m�u cam v�o n�t v?a b?m
            let menuItems = document.querySelectorAll('.menu-item');
            menuItems.forEach(item => item.classList.remove('active'));
            if(element) element.classList.add('active');

            // L?y 3 section d?ch v? c?a b?n
            let tabSea = document.getElementById('sea-freight');
            let tabAir = document.getElementById('air-freight');
            let tabRoad = document.getElementById('road-freight');

            if (type === 'all') {
                // Hi?n t?t c? khi b?m Trang ch?
                if(tabSea) tabSea.style.display = 'block';
                if(tabAir) tabAir.style.display = 'block';
                if(tabRoad) tabRoad.style.display = 'block';
            } else {
                // ?n h?t di
                if(tabSea) tabSea.style.display = 'none';
                if(tabAir) tabAir.style.display = 'none';
                if(tabRoad) tabRoad.style.display = 'none';
                
                // B?m c�i n�o hi?n d�ng c�i d�
                if(type === 'sea' && tabSea) tabSea.style.display = 'block';
                if(type === 'air' && tabAir) tabAir.style.display = 'block';
                if(type === 'road' && tabRoad) tabRoad.style.display = 'block';
                
                // T? cu?n m�n h�nh xu?ng khu v?c d?ch v? cho d?p
                document.getElementById(type === 'sea' ? 'sea-freight' : type === 'air' ? 'air-freight' : 'road-freight').scrollIntoView();
            }
        }
    </script>