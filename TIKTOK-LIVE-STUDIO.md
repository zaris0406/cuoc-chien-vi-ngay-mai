# Bàn giao game PK cho TikTok LIVE Studio

**Trạng thái hiện tại** — Có thể chạy thử trên Windows. Phần kết nối phòng LIVE thật và hình ảnh người xem nhận được còn chờ nghiệm thu. Dùng bản dọc 9:16 cho quy trình bên dưới.

## 1. Đã làm gì?

- Hoàn thành hai bản ngang và dọc. Bản dọc có sân riêng, hai trùm, mười nhân vật, thao tác cảm ứng và chế độ phát 1080 × 1920 ẩn nút điều khiển.
- Điểm tích lũy trong 180 giây. Ghép 10 quân cùng bậc thành một quân bậc kế tiếp, tối đa bậc 5. Mỗi quà tính một lần. Bậc 3–5 hiện tên người tặng cùng tên chiêu.
- Nhận chat, tim, follow và quà từ TikFinity Desktop. Game tự thử kết nối lại sau 3 giây. Trong chế độ phát, hết trận sẽ đợi 5 giây rồi tự chạy trận mới.
- Bản dọc xóa trạng thái khi nhận sự kiện kết thúc LIVE hoặc nhận diện được phòng hay chủ phòng mới. Mất kết nối sẽ xóa lựa chọn phe. Thông báo hết hạn cùng quân, tối đa 5 khung đang hiện và chờ. Khi đầy, game bỏ khung chờ cũ nhất và giữ điểm.
- Đã kiểm thử cả hai bản trong Chrome với WebSocket giả lập. Bản dọc có kiểm tra cảm ứng mô phỏng, đổi phòng, 60 quà liên tiếp và URL cục bộ 1080 × 1920.

**Giới hạn quan trọng** — Game đọc một luồng sự kiện TikFinity trên một máy. Hai phe chơi trong cùng luồng. Nếu khách muốn hai phòng độc lập tự đối điểm, cần bổ sung kết nối phòng thứ hai và kiểm tra tránh cộng trùng. Hai tên streamer chỉ xuất hiện khi nguồn gửi đủ thông tin chủ phòng và đối thủ. Điểm game độc lập với [điểm thi đấu LIVE của TikTok](https://support.tiktok.com/vi/live-gifts-wallet/tiktok-live/live-match).

## 2. Chuẩn bị trên máy khách

- [ ] Khách xác nhận tài khoản có quyền LIVE, truy cập LIVE Studio và sử dụng quà tặng nếu muốn nhận quà. Kiểm tra quyền trong tài khoản thực tế và [hỗ trợ TikTok](https://support.tiktok.com/vi/live-gifts-wallet/tiktok-live/issues-with-tiktok-live).
- [ ] Cài [TikTok LIVE Studio](https://www.tiktok.com/studio/download), [TikFinity Desktop](https://tikfinity.zerody.one/) và [Node.js bản LTS](https://nodejs.org/en/download) trên **cùng máy Windows**. Cài Chrome hoặc Edge để kiểm tra hình. Khách tự đăng nhập, không cần gửi mật khẩu hay khóa phát cho kỹ thuật viên.
- [ ] Tải [LIVE-Studio-Windows.zip](https://github.com/zaris0406/cuoc-chien-vi-ngay-mai/raw/main/LIVE-Studio-Windows.zip), giải nén toàn bộ. Giữ ba tệp LIVE-Studio.cmd, live-studio.cjs và Cuoc-chien-9x16.html cùng thư mục. Khách không cần Git, npm install hoặc OBS.
- [ ] Chuẩn bị điện thoại thứ hai để xem hình phát thật và kiểm tra bình luận. Thống nhất với khách về buổi thử và việc kiểm tra quà có phí, nếu có.

## 3. Dựng cảnh trước khi phát

1. Nhấp đúp **LIVE-Studio.cmd**. Để cửa sổ này mở đến hết buổi. Công cụ chỉ phục vụ HTML trên máy hiện tại qua cổng 18765. Không mở cổng router.
2. Mở [trang thử](http://127.0.0.1:18765/) trong trình duyệt. Kiểm tra âm thanh micro riêng trong Studio. Game không có nhạc hoặc tiếng chiêu tích hợp. Chọn chế độ Hai người trong cài đặt để thử phím D, F, G và 3, 4, 5. Đóng tab thử khi xong.
3. Trong LIVE Studio, tạo cảnh dọc 9:16. Chọn **Thêm nguồn → Link** nếu có, dán nguyên địa chỉ bên dưới. Tên menu có thể khác tùy ngôn ngữ. [TikFinity hướng dẫn thêm nguồn Link](https://tikfinity.zerody.one/tiktok/obsoverlays).

   ```text
   http://127.0.0.1:18765/?obs
   ```

4. Đặt nguồn ở 1080 × 1920 nếu có tùy chọn, căn vừa khung và khóa vị trí. Hậu tố `?obs` bật chế độ LIVE và ẩn nút. Nếu thấy các nút gọi quân hoặc điểm tự tăng khi chưa tương tác, hãy sửa URL. URL thử có máy gọi quân, không dùng để phát.
5. Nếu có camera, đặt phía trên lớp game và tránh che điểm, thông báo giữa sân, tên người tặng và bảng giá quà. Xem lại trên điện thoại vì bình luận và nút TikTok có thể che phần dưới.
6. Nếu Studio từ chối URL nội bộ, thử mở URL phát trong cửa sổ Chrome riêng và chọn nguồn thu cửa sổ trong Studio nếu phiên bản hỗ trợ. Chỉ thu cửa sổ game, cắt thanh trình duyệt và kiểm tra viền. Giữ một nguồn game hoạt động. Tránh thu toàn bộ màn hình có thông tin riêng.

## 4. Bắt đầu buổi thử LIVE

Thao tác bắt đầu phát có thể đưa hình ảnh ra công chúng. Chỉ thực hiện khi khách sẵn sàng. Ưu tiên cảnh chờ trong lúc kỹ thuật viên kiểm tra.

1. Khách bắt đầu LIVE trong Studio. Kết nối TikFinity Desktop tới đúng tài khoản đang phát. Kiểm tra tên phòng và sự kiện đến trong TikFinity. [Event API](https://tikfinity.zerody.one/tiktok/dapi) dùng WebSocket `ws://localhost:21213/` trên cùng máy.
2. Hiển thị nguồn game. Trước lượt kiểm tra chính thức, tải lại nguồn một lần nếu cần bắt đầu từ 0. Đồng hồ chạy ngay khi trang mở, kể cả trước khi TikFinity nhận sự kiện. **Tải lại giữa trận làm mất điểm.**
3. Nhờ người xem thử chat `1`, sau đó thả tim. Xác nhận điểm trái tăng. Chat `2`, thả tim lần nữa và xác nhận điểm phải tăng. Chat chọn phe không tự cộng điểm. Thử follow từ người chưa theo dõi nếu phù hợp.
4. Nếu khách đồng ý kiểm tra quà thật, xác nhận số xu hiển thị trước khi gửi. Đối chiếu một quà đơn và một chuỗi nhỏ với nhật ký TikFinity. Không cần mua quà đắt để xem hiệu ứng, dùng bản thử ở bước 3. Không ghi nhận đã nghiệm thu quà thật nếu chưa có sự kiện thật.
5. Theo dõi trọn một trận, kiểm tra chuyển trận sau 5 giây và xác nhận hình, tiếng, độ trễ trên điện thoại. Khi kết thúc, dừng LIVE trong Studio, ngắt TikFinity và nhấn Ctrl+C trong cửa sổ chạy game.

## 5. Quy tắc để đối chiếu

| Tương tác | Kết quả |
|---|---|
| Chat 1 hoặc 2 | Phe Ác bên trái hoặc phe Thiện bên phải |
| Tim | 1 điểm mỗi tim, tối đa 100 điểm mỗi sự kiện |
| Follow | 5 điểm |
| Quà | 10 điểm × giá xu mỗi món × số lượng |
| 1 / 10 / 100 / 1.000 / 10.000 xu | Mốc bắt đầu bậc 1 / 2 / 3 / 4 / 5 |

Trước khi chọn phe, tim mặc định bên trái, follow bên phải, quà đầu phân phe theo số người đã chọn. Quà chuỗi loại 1 tính ở sự kiện kết thúc. Game dùng các trường `diamondCount`, `repeatCount`, `repeatEnd`, `giftType`, `msgId`. Nếu phiên bản TikFinity gửi cấu trúc khác, cần điều chỉnh bộ nhận trong mobile/game.js, dựng lại HTML và thử lại. Game không có cơ sở dữ liệu để khôi phục điểm hoặc bù sự kiện đã mất.

## 6. Còn cần làm gì trước khi bàn giao?

| Kiểm tra | Người làm | Đạt khi |
|---|---|---|
| Quyền tài khoản và LIVE Studio | Khách | Có thể phát từ PC và bật tính năng cần dùng |
| Nguồn Link hoặc thu cửa sổ | Kỹ thuật | Hình dọc phủ khung, không lộ nút điều khiển và dữ liệu cá nhân |
| Kết nối thật | Kỹ thuật + khách | Chat, tim, follow và quà thực tế đúng phe, đúng điểm, chuỗi không cộng hai lần |
| Đổi phòng và mất mạng | Kỹ thuật | Tên, phe, điểm được xử lý đúng theo mục 1, sau kết nối lại có sự kiện mới |
| PK hai streamer nếu sử dụng | Kỹ thuật | Kiểm tra nguồn có gửi dữ liệu đối thủ và tương tác mong muốn. Nếu thiếu, xác định phạm vi tích hợp tiếp |
| Chạy thử liên tục 20–30 phút | Khách + kỹ thuật | Nhiều trận liên tiếp ổn định, không mất nguồn hoặc bị che nội dung |

## 7. Xử lý nhanh

- **Không mở được URL** — Kiểm tra Node.js bằng `node -v`, giữ cửa sổ chạy game mở và đảm bảo không có phiên khác chiếm cổng 18765. Không dừng tiến trình lạ.
- **Có hình nhưng điểm đứng yên** — Xem sự kiện trong TikFinity, xác nhận đúng phòng, đúng URL có `?obs`. Thử `Test-NetConnection localhost -Port 21213` trong PowerShell. Cổng mở chỉ chứng minh có dịch vụ đang lắng nghe. Vẫn cần thử chat và tim.
- **Nguồn dừng sau khi chuyển cảnh** — Kiểm tra nguồn đang hiển thị. Nếu cần, thử ẩn rồi hiện lại theo [hướng dẫn TikFinity](https://tikfinity.zerody.one/studiofix). Thao tác có thể khiến trang tải lại, nên làm giữa hai trận.
- **Không có tên streamer** — Kiểm tra dữ liệu chủ phòng và sự kiện PK. Game chủ động để trống nếu thiếu tên. Không điền tên khán giả thay chủ phòng.
- **Cần hỗ trợ** — Ghi lại phiên bản ứng dụng, giờ xảy ra lỗi, bước tái hiện và ảnh đã che thông tin riêng. Không đăng khóa stream, cookie, tài khoản hoặc nhật ký người xem vào repo công khai.
