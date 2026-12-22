# Cách thêm, sửa, xóa bài viết

Chỉ cần tài khoản GitHub có quyền ghi vào repo. Làm hết trên trình duyệt.

## Thêm bài
1. Trên trang web, mở **Bài viết** rồi bấm **Viết bài mới**. GitHub mở sẵn một file mẫu.
2. Đổi tên file (ô trên cùng): chữ thường, không dấu, nối bằng `-`, đuôi `.md`. Ví dụ `khac-che-abrams.md`. Tên file là địa chỉ của bài.
3. Sửa phần giữa hai dòng `---`:
   - `title`, `summary`, `author`: giữ trong dấu ngoặc kép.
   - `topic`: `counter` (khắc chế), `guide` (hướng dẫn) hoặc `fact-check` (kiểm chứng).
   - `date`: dạng `năm-tháng-ngày`, ví dụ `2026-12-22`.
   - `items`, `heroes`, `sources`: không bắt buộc. Muốn dùng thì xóa dấu `#` đầu dòng (giữ nguyên các khoảng trắng thụt vào). Tên đồ/tướng viết như trên địa chỉ trang (`healbane`, `abrams`); viết sai thì thẻ đó không hiện.
4. Viết nội dung bên dưới. `## Đề mục` tạo một mục trong mục lục.
5. Bấm **Commit changes**, chọn commit thẳng vào `main`.

Bài tiếng Việt nằm ở `src/content/posts/vi/`, tiếng Anh ở `src/content/posts/en/`. Hai bản **cùng tên file** thì nút đổi ngôn ngữ chuyển qua lại giữa chúng. Chỉ có một ngôn ngữ cũng được.

Bài không dùng được mã HTML (sẽ hiện thành chữ) và chỉ nhận link `http`, `https`, `mailto`.

## Sửa bài
Mở bài trên web, kéo xuống cuối, bấm **Sửa bài này**, sửa rồi **Commit changes**. Nên thêm dòng `updated: 2026-12-23` (ngày bạn sửa). Đừng đổi tên file, link cũ sẽ hỏng.

## Xóa bài
Bấm **Sửa bài này**, ở góc trên bên phải bấm **⋯ → Delete file**, rồi **Commit changes**. Xóa cả bản ngôn ngữ kia nếu có.

## Sau khi commit
GitHub tự dựng lại web, thường mất vài phút. Xem ở tab **Actions** của repo: dấu vàng là đang chạy, xanh là xong, đỏ là lỗi. Xong mà chưa thấy thay đổi thì tải lại trang.

## Khi bị dấu đỏ
Web vẫn giữ bản cũ, không hỏng. Nhưng mọi cập nhật (kể cả dữ liệu game hằng ngày) sẽ đứng lại cho đến khi sửa xong.
1. Tab **Actions** → bấm lần chạy bị đỏ → **build** → tìm dòng lỗi. Thường có tên file và tên trường bị sai.
2. Lỗi hay gặp: thiếu `title`/`summary`/`topic`/`date`/`author`; `topic` không đúng ba giá trị trên; ngày sai dạng; thiếu dấu `"` hoặc dấu `---`; `url` trong `sources` không bắt đầu bằng `https://`.
3. Sửa file, commit lại. Không tìm ra lỗi thì xóa bài vừa thêm (hoặc nhờ người quản lý repo).
