# Bizora Video Studio — Kênh phát hành Windows

[Trang tải chính thức](https://videoai.bizora.com.vn/) · [Tiếng Việt](https://videoai.bizora.com.vn/vi/)

Kho công khai chứa website, thông tin phát hành và dữ liệu cập nhật cho Bizora Video Studio.

## Cập nhật website

1. Sửa nội dung tính năng hoặc hướng dẫn theo cặp tiếng Việt và tiếng Anh trong `tools/content.mjs`. Giữ nguyên slug đã phát hành nếu chưa có chuyển hướng.
2. Sửa mẫu trang con và trang Việt trong `tools/site.mjs`. Trang chủ tiếng Anh nằm ở `index.html`, phần giữa hai mốc `discovery` được tạo tự động.
3. Chạy `node tools/site.mjs` từ repo để sinh HTML và sitemap. Lưu các tệp kết quả cùng thay đổi nguồn. Host chỉ cần phục vụ tệp tĩnh.
4. Chạy `node tools/site.mjs --check` để kiểm tra bản sinh. Dùng `python -m http.server 8080 --bind 127.0.0.1` để thử tại máy và mở [bản Việt](http://127.0.0.1:8080/vi/).

## Đo hiệu quả

- Theo dõi lượt hiển thị và nhấp từ Google trong [Search Console](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fvideoai.bizora.com.vn%2F). Lọc theo trang và tách truy vấn có chữ Bizora khỏi nhóm tìm theo tính năng.
- Đo lường GA4 mặc định tắt. Khi đã có luồng dữ liệu web đúng tên miền, đặt mã đo lường công khai `G-…` vào `MEASUREMENT_ID` trong `app.js`, cập nhật phiên bản URL script trong trang chủ và mẫu, rồi tạo lại HTML. Không đưa khóa bí mật vào website.
- Khi đã cấu hình, khách có thể bật hoặc tắt đo lường ở chân trang. Chỉ tải thẻ Google trên tên miền chính sau khi khách bật. Kiểm tra trong DebugView bằng phiên gỡ lỗi được phép.
- Sự kiện `download_click` ghi nhận thao tác nhấp theo `destination` (Microsoft Store, bộ cài hoặc trang phát hành), `placement` và `page_language`. Một lượt nhấp chưa xác nhận tải xong hoặc cài thành công.
