# Báo cáo rà soát MTRAVEL (29/12/2026)

## Đã sửa
| Lỗi | Cách kiểm tra | Đã thử |
|---|---|---|
| Tìm kiếm khớp cả dữ liệu ẩn (gõ "price" ra mọi mục) | Gõ "price": 0 kết quả | Có |
| Chưa nối backend nhưng vẫn cho điền và gửi form | Để trống API_URL: nút gửi bị khóa, có thông báo | Có |
| Gợi ý lịch trình không đổi theo ngôn ngữ | Tạo lịch trình, chuyển EN | Có |
| Chọn Quảng Bình luôn rỗng (không có sản phẩm) | Đã bỏ lựa chọn | Có |
| Tiêu đề trang ghi "Web demo" | Xem tab trình duyệt | Đọc mã |
| Ô ngày cho chọn ngày quá khứ; hotline không bấm gọi được | Mở lịch; điền HOTLINE | Đọc mã |
| Backend nhận ngày không tồn tại (31/02) | Gửi ngày sai | Chỉ kiểm cú pháp |
| Tra cứu lệch giữa +84 và 0 | Đặt bằng 09…, tra bằng +849… | Chỉ kiểm cú pháp |
| Không chặn gửi liên tục (giới hạn 5 lần/giờ/số điện thoại) | Gửi 6 lần | Chỉ kiểm cú pháp |

Giới hạn theo số điện thoại không chặn được bot đổi số.

## Màn hình 360 / 768 / 1440 px
Không tràn ngang, menu hiển thị, không có lỗi JavaScript. Chưa soát bằng mắt, chưa thử trên máy thật.

## Còn thiếu, chưa được coi là hoàn thành
- Đặt chỗ và tra cứu: cần triển khai Code.gs, điền API_URL, OWNER_EMAIL, HOTLINE; rồi đặt thử một đơn thật.
- Dữ liệu chưa xác minh trong app.js: giá, thời lượng, dịch vụ, tên đối tác (kể cả Maia Spa). Một số điểm bản đồ chỉ là từ khóa chung.
- Chính sách hủy, bảo mật, thông tin pháp nhân: cần nội dung từ M Travel.
- Thanh toán trực tuyến: chưa có.
- Local Pass và trang đối tác: đang ẩn, vẫn là mô phỏng (mã QR giả, mã sinh tại trình duyệt). Giữ nguyên, chờ quyết định xóa hay làm thật.
- Bản tiếng Hàn và một số thông báo chưa dịch đủ.
- Nhận diện thương hiệu: chưa thiết kế lại.

## Vận hành
Làm theo README.txt. Sau khi sửa Code.gs phải triển khai phiên bản mới. Đổi giá ở cả app.js và Code.gs.
