# Cuộc chiến vì ngày mai • Bản dọc 9:16

Trên điện thoại, mở file Cuoc-chien-9x16.html bằng trình duyệt có hỗ trợ JavaScript. Nếu máy chỉ cho xem trước tệp, dùng đường dẫn web tới bản đã triển khai trên máy chủ tĩnh. Bản trong ZIP cần giải nén đầy đủ rồi mở index.html. Không cần cài Node để chơi.

Hai hàng nút dưới cùng gọi quân tím và xanh. Chạm nút thanh trượt để đổi chế độ hoặc ẩn nút. Chạm sân để hiện lại. Bản dọc hỗ trợ điều khiển cảm ứng khi chơi thử. TikFinity chạy trên máy tính nên dùng bản dọc trong OBS trên chính máy tính đó để nhận quà. Điện thoại mở HTML trực tiếp không kết nối TikFinity trên máy tính qua localhost.

- C mở cài đặt. Chọn Đấu thử để có máy gọi quân, Hai người để tự điều khiển, hoặc TikTok LIVE. Bấm Bắt đầu trận mới để áp dụng.
- A S D F G gọi quân phe Ác. 1 2 3 4 5 gọi quân phe Thiện. Mỗi nút mô phỏng một quà giá thấp nhất của bậc tương ứng.
- H ẩn hoặc hiện nút. R mở trận mới. Phím cách tạm dừng khi chơi offline.
- Điểm tích lũy suốt 3 phút, không có giới hạn. Bên dẫn điểm có số màu vàng phát sáng. Hết giờ, bên nhiều điểm hơn thắng, bằng điểm thì hòa.

## Ghép quân

| Bậc | Xu mỗi quà | Phe Ác / Phe Thiện | Điểm tối thiểu |
|---|---|---|---|
| 1 | 1–9 | Tiểu Quỷ / Tu Sĩ | 10 |
| 2 | 10–99 | Cốt Cung / Tinh Cung | 100 |
| 3 | 100–999 | Tà Nhãn / Thánh Nữ | 1.000 |
| 4 | 1.000–9.999 | Quỷ Tướng / Thánh Kỵ | 10.000 |
| 5 | 10.000 trở lên | Ma Long / Kim Ưng | 100.000 |

Trong mỗi trận, mỗi phe tự ghép 10 quân cùng bậc lên 1 quân bậc kế, giữ phần dư và dừng ở bậc 5. Ví dụ 123 quà bậc 1 tạo 1 quân bậc 3, 2 quân bậc 2 và 3 quân bậc 1. Mỗi xu cộng 10 điểm. Ghép quân không thay đổi tổng điểm. Viện binh xuất hiện trong 10 giây, điểm giữ đến hết trận.

## Nhân vật và hiệu ứng

Chỉ bậc 3–5 có thông báo giữa sân khi triệu hồi hoặc ghép lên bậc. Bậc 2 vẫn bắn tên. Bậc 4 có khung pha lê và sét theo phe. Bậc 5 có vương miện, cánh vàng và chữ bảy màu. Mỗi lượt gọi chỉ thông báo một lần, kể cả khi hiệu ứng lặp lại. Hai lượt gần như đồng thời có thể hiện chung, hàng đợi tối đa 5 khung, mỗi khung tối đa 2 thông báo. Khi đầy, game bỏ khung chờ cũ nhất, không mất điểm. Thông báo hết hạn cùng viện binh hoặc khi ghép hết quân bậc đó. Phím D, F, G thử thông báo phe Ác. Phím 3, 4, 5 thử thông báo phe Thiện.

Ma Vương bên trái đối đầu Tổng Lãnh Thiên Thần bên phải. Mỗi phe có năm nhân vật riêng. Mỗi bậc hiện một nhân vật đại diện kèm tên rút gọn của người vừa góp quà ở bậc đó hoặc kích hoạt ghép. Tim và follow chỉ cộng điểm.

- Bậc 1 bước hai nhịp, không hiệu ứng.
- Bậc 2 bắn tên đỏ hoặc xanh.
- Bậc 3 Tà Nhãn mở pháp trận tím rồi phóng ba luồng lửa ma qua cổng. Thánh Nữ bắn sao lam. Nhấn D để thử Tà Nhãn, F để thử Quỷ Tướng.
- Bậc 4 Quỷ Tướng tung Vực Thẳm với cầu tím, lốc xoáy và vụ nổ. Thánh Kỵ tung Thánh Lôi.
- Bậc 5 Ma Long gọi Thiên Thạch tím hồng bằng phím G. Kim Ưng gọi Tinh Quang vàng bằng phím 5. Mỗi chiêu có ba đợt trong 10 giây, không cộng thêm điểm. Mã hiệu ứng nằm trong tier5.js.

Kỹ năng tự phát khi xuất hiện và lặp trong thời gian viện binh. Hiệu ứng minh họa điểm đã tính từ quà, không cộng điểm lần hai. Nhấn A S D F G trong chế độ Hai người để xem lần lượt năm bậc. File ảnh nằm trong assets, mã hiệu ứng trong scene.js.

## Phát trực tiếp

Tên hai TikToker xuất hiện phía trên điểm số khi nguồn LIVE gửi thông tin chủ phòng và người đấu PK. Game ưu tiên biệt danh, sau đó dùng @tài_khoản. Bên thiếu dữ liệu để trống. Nếu chỉ có thông tin chủ phòng, tên hiện bên trái. Tên người tặng hiện dưới nhân vật và trong thông báo kỹ năng. Khi LIVE kết thúc hoặc thay mã phòng hay chủ phòng, game xóa dữ liệu phòng cũ và bắt đầu trận mới. Khi mất kết nối, người xem cần chọn lại phe. Lệnh chat 1 và 2 vẫn hoạt động.

1. Mở TikFinity Desktop trên cùng máy và kết nối phòng LIVE của bạn. Game nghe Event API tại ws://localhost:21213/. Trạng thái đã nối chỉ xác nhận kết nối với ứng dụng. Hãy thử bình luận và thả tim để kiểm tra luồng sự kiện thực tế.
2. Trong OBS thêm Browser Source. Bỏ chọn Local File. Nếu lưu đúng thư mục dự án, dùng URL file:///D:/Game%20TikTok/mobile/index.html?obs với kích thước 1080 × 1920. Nếu di chuyển thư mục, mở index.html bằng Chrome, chép địa chỉ rồi thêm ?obs vào cuối. Bản dọc phủ kín khung hình. Tránh tải lại nguồn giữa trận.
3. Người xem chat 1 chọn phe Ác, 2 chọn phe Thiện. Có thể đổi phe. Trước khi chọn, tim tính cho phe Ác, follow cho phe Thiện, quà đầu tiên tự phân phe luân phiên theo số người đã có phe. Sau khi chọn, mọi tương tác theo phe đã chọn. Chat khác không tính điểm.
4. Mỗi tim thêm 1 điểm (tối đa 100 mỗi sự kiện), mỗi follow thêm 5 điểm. Cả hai không cộng tiến độ ghép. Quà chuỗi tính khi kết thúc. Mỗi phe hiển thị tối đa một viện binh đại diện mỗi bậc. LIVE tự chuyển trận sau 5 giây và chuyển tối đa 2.000 sự kiện trong thời gian nghỉ sang trận mới.
5. Nên thử trong phiên kiểm tra trước khi lên sóng. Chưa thử với phòng LIVE thật. Điểm trong game độc lập với kết quả PK của TikTok. Game không lưu lịch sử và không khôi phục sự kiện bị mất khi ngắt mạng.

## Tham khảo

- [Clip do khách cung cấp](https://www.tiktok.com/@huyvq_44/video/7713541399819341063) dùng ảnh bìa và mô tả để tham khảo hai phe, mốc mét và tương tác. Luật, thời gian và hệ số được thiết kế cho bản này.
- [TikTok LIVE Match](https://support.tiktok.com/vi/live-gifts-wallet/tiktok-live/live-match)
- [TikFinity Event API](https://tikfinity.zerody.one/tiktok/dapi)

