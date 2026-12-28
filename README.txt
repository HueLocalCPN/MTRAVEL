M TRAVEL VIETNAM LOCAL — HƯỚNG DẪN ĐƯA WEB VÀO SỬ DỤNG

A. Nơi nhận đơn (Google Sheets)
1. Tạo một Google Sheet mới > Tiện ích mở rộng > Apps Script.
2. Dán nội dung backend/Code.gs, điền OWNER_EMAIL, bấm Lưu.
3. Triển khai > Tuỳ chọn triển khai mới > Ứng dụng web.
   Thực thi dưới tên: Tôi. Người có quyền truy cập: Bất kỳ ai.
4. Cấp quyền, sao chép URL kết thúc bằng /exec.
5. Dán URL vào API_URL trong config.js; điền HOTLINE.
Không chia sẻ công khai file Sheet (có thông tin khách).

B. Đưa web lên GitHub Pages
1. Tải toàn bộ file (trừ file ZIP) lên kho MTRAVEL, giữ nguyên thư mục assets.
2. Settings > Pages > Deploy from a branch > main > / (root).

C. Dùng hằng ngày
- Đơn mới nằm ở trang tính "Don". Sửa cột "Trạng thái" (vd: Đã xác nhận, Đã huỷ);
  khách tra cứu bằng mã đơn + số điện thoại sẽ thấy trạng thái mới.
- Đổi giá: sửa cả app.js và PRICES trong Code.gs, rồi triển khai phiên bản mới.

D. Trước khi mở cho khách
Kiểm tra giá, tên đối tác, lịch trình; bổ sung chính sách huỷ và bảo mật.
Local Pass và trang đối tác đang được ẩn. Web chưa có thanh toán trực tuyến.
Giữ ghi công ảnh ở chân trang.
