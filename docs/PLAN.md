# Plan: Deadlock Guide

Cập nhật: 2026-12-22. Đọc file này trước khi làm bất kỳ phần nào.

## 1. Mục tiêu

- Trang web miễn phí về game **Deadlock**, dùng cho cá nhân: tối đa khoảng 3 người, không vào thường xuyên.
- Deploy bằng GitHub Pages từ repo `https://github.com/NguyenThanhHuy-dev/deadlock_fibonancii` (public, nhánh `main`).
- Code nằm ở `~/Sites/deadlock-guide`, tách khỏi mọi dự án khác.
- Không tốn phí, không server, không database.

Ba chặng lớn theo yêu cầu gốc:

1. **Cung cấp thông tin**: chỉ đọc, chưa có tạo bài đăng.
2. **Tự cập nhật thông tin**: meta mới, tier list, bản cập nhật game lấy từ API.
3. **Người dùng đăng và chỉnh sửa bài**.

## 2. Yêu cầu của chủ dự án

- [ ] Song ngữ **en và vi**, có nút chuyển. Bản en đối chiếu nguồn gốc. Bản vi do mình viết.
- [ ] **Nghiệm thu cuối**: đưa chủ dự án một file gom toàn bộ tiếng Việt để duyệt và chỉnh cách giải thích.
- [ ] **Đa dạng nguồn**, không chỉ lọc từ chat Gemini.
- [ ] Tier list lấy theo tỉ lệ thắng từ API, **ghi nguồn ngay trên giao diện**.
- [ ] Tier list **chia theo chế độ chơi**.
- [ ] Kiểm chứng các điểm chưa chắc: làm ở chặng bài đăng, sau khi layout xong.
- [ ] Làm việc theo plan, **chia cho subagent** (ví dụ một agent viết bài, một agent code layout).

## 3. Nội dung cần có

| # | Nội dung | Chi tiết | Phase |
|---|---|---|---|
| 1 | Hướng dẫn cơ bản | mục tiêu, chế độ, đường, souls, cửa hàng | 1a |
| 2 | Macro | đi đường, giữa trận, mục tiêu, khi thua tiền | 1a |
| 3 | Mốc thời gian | sự kiện theo phút, thời gian hồi | 1a |
| 4 | Vị trí trên bản đồ | bản đồ đánh số, giải thích từng điểm, thay đổi theo mốc thời gian | 1c |
| 5 | Phân loại tướng | nhóm lối chơi, độ khó, cách chơi, màu đồ ưu tiên, đường nên đi | 1b (dữ liệu API), phần nhận định viết tay ở 3 |
| 6 | Chiêu từng tướng | mô tả, chỉ số | 1b |
| 7 | Chi tiết trang bị | giá, bậc, màu, hiệu ứng, ghép đồ, lọc | 1b |
| 8 | Tier list và meta | theo chế độ chơi và rank | 2 |
| 9 | Cách lên đồ hot, gợi ý lên đồ | theo thống kê build | 2 |
| 10 | Bản cập nhật game | danh sách patch notes mới | 2 |
| 11 | Bài đăng | ví dụ trang bị đặc biệt cần lên để counter (giảm hồi máu, v.v.) | 3 |

Ý tưởng khác từ chat Gemini, chưa xếp phase (hỏi chủ dự án trước khi làm): danh sách rank,
lộ trình farm rừng, kỹ thuật di chuyển và tiếng bước chân.

## 4. Kiến trúc

- Astro, bài viết là Markdown trong `src/content/{en,vi}/` (hai ngôn ngữ cùng tên file).
- Dữ liệu API được chụp lại thành JSON trong repo rồi mới build. API lỗi thì web dùng dữ liệu cũ.
- GitHub Actions: deploy khi push `main`. Phase 2 thêm lịch chạy hằng ngày.
- GitHub tắt lịch chạy nếu repo public không hoạt động 60 ngày: commit dữ liệu mới giúp giữ lịch.

## 5. Nguồn

| Nguồn | Dùng cho | Ghi chú |
|---|---|---|
| deadlock.wiki (API `api.php`) | luật chơi, số liệu | CC BY-NC-SA 4.0: phải ghi nguồn, phi thương mại |
| api.deadlock-api.com | tướng, chiêu, đồ, bản đồ, thống kê, patch | không cần key |
| deadlockhandbook.com, deadlock.mgn.gg | đối chiếu, mẹo chơi | trang cộng đồng |
| Chat Gemini 1: `https://share.gemini.google/fllsmK2obb0M` | ý tưởng phân loại tướng | chưa kiểm chứng |
| Chat Gemini 2: `https://share.gemini.google/fr7j0bOOjzZl` | ý tưởng lên đồ, macro, bản đồ | chưa kiểm chứng |

Liquipedia chặn request tự động: không lấy dữ liệu từ đó.

### API đã thử (2026-12-22)

| Endpoint | Trả về |
|---|---|
| `/v1/assets/heroes?only_active=true` | 44 tướng |
| `/v1/assets/items` | trang bị và chiêu |
| `/v1/assets/map` | vị trí mục tiêu, zipline, bãi quái |
| `/v1/analytics/hero-stats` | thắng/thua theo tướng |
| `/v1/analytics/hero-counter-stats`, `hero-synergy-stats`, `item-stats`, `hero-build-stats` | counter, synergy, đồ, build (chưa gọi thử) |
| `/v1/builds` | build cộng đồng (chưa gọi thử) |
| `/v2/patches` | 30 bản tin gần nhất, gộp forum và Steam: `title`, `pub_date`, `link`, `content` (HTML), `source` |
| `/v1/patches/big-days` | 18 mốc ngày cập nhật lớn |

Lưu ý:
- Tham số `language=vietnamese` vẫn trả mô tả tiếng Anh. Patch notes chỉ có tiếng Anh.
- Mô tả đồ, chiêu và patch notes chứa HTML/SVG: phải lọc (sanitize) trước khi hiển thị.
- Bộ lọc thống kê: `game_mode=normal|street_brawl`, `match_mode=ranked|unranked`,
  `min_average_badge` / `max_average_badge`.

## 6. Các phase

| Phase | Việc | Xong khi | Trạng thái |
|---|---|---|---|
| 1a | Khung web, nút en/vi, 3 bài (cơ bản, macro, mốc thời gian), workflow deploy | web chạy trên GitHub Pages, hai ngôn ngữ đủ 3 bài có nguồn | xong local (đã soát UI và nguồn); chưa commit, chưa push |
| 1b | Script chụp dữ liệu API; trang tướng, chiêu, trang bị; lọc theo màu và giá | đủ tướng đang chơi được và đồ mua được | xong local: 42 tướng, 173 đồ (`npm run data` để cập nhật); chưa commit |
| 1c | Bản đồ tương tác đánh số, chú thích en/vi | bấm vào số hiện giải thích | chưa làm |
| 2 | Tier list, meta, build, counter, patch notes; Actions cập nhật hằng ngày | có nguồn và ngày cập nhật trên giao diện; lọc theo chế độ | chưa làm |
| 3 | Đăng và sửa bài (Markdown trên github.com; Decap CMS chỉ khi cần form) | người có quyền repo đăng được bài | chưa làm |
| Cuối | Nghiệm thu tiếng Việt | chủ dự án duyệt `src/content/vi/*.md` và khối `vi` trong `src/i18n.ts` (gom thành một file) | chưa làm |

## 7. Cách làm

Phiên chính lập plan, viết brief, duyệt kết quả và hỏi chủ dự án. Subagent làm việc, mỗi agent
một vùng file, chạy song song khi vùng file không trùng.

| Phase | Agent A (code) | Agent B (nội dung/dữ liệu) | Sau đó |
|---|---|---|---|
| 1b | trang tướng, đồ, bộ lọc: `src/pages`, `src/layouts`, `src/styles` | script chụp API và lọc HTML: `scripts/`, `src/data/` | agent kiểm tra UI |
| 1c | component bản đồ | chú thích en/vi | agent kiểm tra UI |
| 2 | trang tier list, meta, patch notes | lấy analytics, workflow hằng ngày | agent kiểm tra UI |
| 3 | layout và danh sách bài | bài en/vi, danh sách điểm cần kiểm chứng trong game | agent soát nội dung |

Hai agent thống nhất cấu trúc dữ liệu trước khi bắt đầu. Subagent không commit, không push.
Commit: một dòng tiếng Anh, tối đa 72 ký tự, chỉ khi chủ dự án đồng ý.

## 8. Ghi chú và điểm còn mở

- API thiếu mô tả: 16 tướng, 17 đồ, chiêu Rake của Mina. Bổ sung tay ở chặng bài đăng.
- 17 đồ giá 9999 là đồ legendary chỉ có ở Street Brawl, giao diện ghi nhãn riêng.
- Phân loại tướng (đường nên đi, màu đồ ưu tiên) chưa có trong API: viết tay ở Phase 3.

- Kiểm chứng trong game (chặng bài đăng): Bell Tower có chuông báo không (wiki nói có, hồi 30 giây);
  mọi nội dung lấy từ chat Gemini trước khi đăng.
- Nguồn mâu thuẫn: chu kỳ đợt lính (wiki 30 giây, mgn.gg 25 giây; đang dùng wiki), mốc Unstable Rift,
  mốc Walker hết giảm sát thương.
