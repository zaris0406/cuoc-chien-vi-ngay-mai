# Cuộc chiến vì ngày mai

Game PK tương tác cho TikTok LIVE. Khán giả chọn phe Ác hoặc Thiện và gọi quân bằng quà tặng. Trận kéo dài 3 phút, bên có nhiều điểm hơn thắng.

**[Hướng dẫn cài đặt, kiểm thử và bàn giao TikTok LIVE Studio](TIKTOK-LIVE-STUDIO.md)**

| Mục đích | Tệp |
|---|---|
| Bàn giao cho khách dùng Windows | [Gói LIVE Studio](LIVE-Studio-Windows.zip) |
| Chơi thử trên điện thoại | [Bản HTML dọc tự chứa](Cuoc-chien-9x16.html) |
| Mã game dọc và hướng dẫn | [mobile/](mobile/) · [ZIP 9:16](Cuoc-chien-9x16.zip) |
| Bản ngang đã chốt | [index.html](index.html) · [ZIP ngang](Cuoc-chien-vi-ngay-mai.zip) |
| Hình gốc và cách xuất sprite | [art-v3/](art-v3/) |

<img src="mobile-360.jpg" width="270" alt="Điều khiển dọc"> <img src="mobile-obs.jpg" width="270" alt="Chế độ phát sóng">

Ảnh trên dùng dữ liệu thử. Bản dọc đã kiểm thử trên Chrome với sự kiện giả lập. Cần nghiệm thu trên LIVE Studio và TikFinity thật. GitHub lưu mã nguồn, không tự kết nối với phòng LIVE.

## Phát triển

Dùng Node.js LTS và Google Chrome. Chạy ở thư mục gốc.

```sh
npm ci
node test.cjs
node mobile/build.cjs
node mobile/test.cjs
node live-studio.cjs
```

Lệnh build cập nhật HTML tự chứa từ thư mục mobile. Sau khi thay mã dọc, đóng gói lại các ZIP liên quan trước khi giao. Bản ngang độc lập với bản dọc. Chỉ bản dọc có sửa lỗi đổi phòng và thông báo quá hạn. Các test dọc có xuất lại ảnh xem thử.

Không đưa cookie, mã đăng nhập, khóa stream hay dữ liệu khán giả thật vào repo công khai.
