---
title: "Công trình phòng thủ: cơ chế chọn mục tiêu, máu, kháng sát thương và bảo vệ công trình"
summary: "Tìm hiểu cách Guardian, Walker, Base Guardian, Shrine và Patron chọn mục tiêu, kháng sát thương và tự bảo vệ trước các đòn tấn công tầm xa hoặc những đợt đẩy đường không có lính hỗ trợ."
topic: guide
date: 2026-12-23
updated: 2026-12-23
author: "Deadlock Guide"
sources:
  - name: "Game files: npc_units.vdata, build 6947 (22/12/2026; theo nguồn được dẫn trong bản gốc)"
    url: https://github.com/SteamDatabase/GameTracking-Deadlock
  - name: "Deadlock Wiki: Lane Guardian"
    url: https://deadlock.wiki/Lane_Guardian
  - name: "Deadlock Wiki: Walker"
    url: https://deadlock.wiki/Walker
  - name: "Deadlock Wiki: Base Guardian"
    url: https://deadlock.wiki/Base_Guardian
  - name: "Deadlock Wiki: Shrine"
    url: https://deadlock.wiki/Shrine
  - name: "Deadlock Wiki: Patron"
    url: https://deadlock.wiki/Patron
  - name: "Deadlock Wiki: Backdoor Protection"
    url: https://deadlock.wiki/Backdoor_Protection
  - name: "Valve: Bản cập nhật 22/05/2026"
    url: https://store.steampowered.com/news/posts/?appids=1422450&enddate=1779486663&feed=steam_community_announcements
  - name: "Valve: Bản cập nhật 29/11/2026"
    url: https://store.steampowered.com/news/app/1422450/view/680768104678033485
  - name: "Valve: Bản cập nhật 06/03/2026 (lưu trữ trên SteamDB)"
    url: https://steamdb.info/patchnotes/22237208/
  - name: "Diễn đàn Valve: Báo cáo về cơ chế đổi mục tiêu của Guardian (21/05/2026)"
    url: https://forums.playdeadlock.com/threads/guardian-doesnt-re-aggro-to-someone-attacking-a-friendly-hero.135047/
  - name: "Deadlock Vault: Objectives"
    url: https://deadlockvault.net/map/objectives
  - name: "SenseOS: Hướng dẫn các mục tiêu trong Deadlock"
    url: https://senseos.gg/guides/deadlock/objectives/
  - name: "Deadlock Handbook: Objectives (nguồn được dẫn trong bản gốc; chưa truy cập để đối chiếu độc lập)"
    url: https://deadlockhandbook.com/map/objectives/
---

## Thứ tự phá hủy công trình

Lane Guardian → Walker → Base Guardian → cả hai Shrine → Patron (hai giai đoạn).

Chỉ cần phá hủy cả hai Base Guardian trên bất kỳ một đường nào là có thể tấn công các Shrine. Phải phá hủy cả hai Shrine trước khi Patron có thể nhận sát thương.

## Công trình có chuyển sang tấn công bạn khi bạn gây sát thương lên tướng địch không?

- **Lane Guardian: Có.** Nếu bạn gây sát thương lên tướng phòng thủ của đối phương khi đang đứng trong phạm vi 15 m tính từ Guardian của họ, Guardian có thể chuyển sang tấn công bạn trong vài giây. Đây là cơ chế đổi mục tiêu tấn công (aggro).
- Một người chơi từng báo cáo rằng trong chế độ Explore Map, Guardian không chuyển sang tấn công lại cùng một người nếu chưa có người chơi khác kích hoạt cơ chế này xen giữa. Đây là báo cáo chưa được xác nhận, không phải cơ chế đã được kiểm chứng trong trận đấu thực tế.
- **Walker và Base Guardian:** chưa có tài liệu ghi nhận cơ chế đổi mục tiêu tương tự khi tướng bị tấn công. Các công trình này tấn công kẻ địch trong tầm, nhưng việc chưa có tài liệu không đồng nghĩa với việc cơ chế đó chắc chắn không tồn tại.

## Lane Guardian (trụ đầu đường)

| Chỉ số | Giá trị |
| --- | --- |
| Máu cơ bản | 5.500 |
| Tia laser | 116 sát thương vũ khí mỗi giây; tầm tấn công 34 m |
| Kháng đạn cơ bản | 10% |
| Thưởng Souls theo tài liệu | 1.375 Souls |

- Thường ưu tiên tấn công kẻ địch gần nhất, trừ trường hợp kích hoạt cơ chế đổi mục tiêu nêu trên.
- Đánh cận chiến tướng và lính cận chiến trong phạm vi khoảng 5 m. Đỡ đòn (Parry) thành công sẽ làm Guardian choáng trong 2 giây và khiến nó không thể đánh cận chiến trong 5 giây. Guardian vẫn có thể sử dụng laser sau khi hết choáng.
- Theo Wiki, Guardian có một hệ số kháng đạn riêng là -25% đối với sát thương từ tướng.
- Kháng sát thương theo thời gian (không áp dụng với sát thương chuẩn – Pure Damage) bắt đầu ở mức +50%, giảm về 0% ở phút 6:00 và còn -50% từ phút 12:00. Kháng dương giúp giảm sát thương phải nhận, còn kháng âm khiến Guardian nhận thêm sát thương.
- Guardian miễn nhiễm sát thương nếu không có lính hoặc tướng phe tấn công trong phạm vi 24 m. Đây là điều kiện theo khoảng cách, không phải tầm tấn công của laser. Các đòn tấn công từ tướng ở quá xa cũng có thể bị hạn chế kể cả khi có đợt lính đồng minh ở gần.
- Bắn trúng lò lửa (brazier) của Guardian được tính là headshot.

## Walker

| Chỉ số | Giá trị |
| --- | --- |
| Máu tối đa | Ban đầu 6.000; tăng lên 9.000 khi một Walker đồng minh khác bị phá hủy; 12.000 khi cả hai Walker còn lại bị phá hủy |
| Kháng đạn cơ bản | 35% |
| Tổng thưởng Souls | 3.675 Souls |

Khi một Walker của đội bị phá hủy, mỗi Walker còn lại của đội đó được tăng 3.000 máu tối đa và hồi một lượng máu.

**Đòn tấn công**

Tất cả các đòn tấn công dưới đây đều gây sát thương Spirit.

- **Fire Beam (tia lửa):** gây sát thương mỗi giây bằng 2% máu tối đa của mục tiêu gần nhất.
- **Stomp (giậm đất):** tấn công kẻ địch trong phạm vi khoảng 15 m, gây 350 sát thương cộng thêm 15% máu tối đa của từng mục tiêu và làm choáng trong 2 giây. Wiki ghi thời gian hồi chiêu là 7 giây, trong khi một số nguồn khác vẫn ghi 6 giây; chưa kiểm chứng giá trị hiện tại trong game.
- **Rocket Barrage (loạt đạn nổ):** bắn 6 quả đạn, mỗi quả gây 200 sát thương khi trúng mục tiêu. Đạn tạo vùng cháy tồn tại trong 5 giây, gây 25 sát thương mỗi giây và giảm 10% kháng đạn, kháng Spirit. Đòn này có thời gian hồi chiêu 10 giây; Stomp có thể ngắt đòn trong 1 giây chuẩn bị.

**Cơ chế phòng thủ**

- Không thể nhận sát thương trước khi Guardian cùng đường bị phá hủy. Walker cũng miễn nhiễm sát thương nếu không có kẻ địch trong phạm vi 22 m.
- Không thể bị headshot.
- Kháng sát thương theo thời gian giảm từ +65% ở đầu trận xuống -65% ở phút 18:00.
- Khi có nhiều kẻ địch trong phạm vi 51 m, Walker giảm sát thương vũ khí phải nhận: giảm 20% khi có 3 kẻ địch, tối đa 50% khi có 6 kẻ địch. Chưa kiểm chứng chính xác những loại đơn vị được tính vào cơ chế này.
- Tướng phòng thủ đứng trong phạm vi 28 m tính từ Walker đồng minh được tăng 15% kháng đạn và kháng Spirit.

**Phần thưởng:** phá hủy mỗi Walker của đối phương sẽ mở thêm một ô trang bị cho đội tấn công, tối đa 3 ô bổ sung.

## Base Guardian (trụ bảo vệ căn cứ)

Mỗi đường có hai Base Guardian.

| Chỉ số | Giá trị |
| --- | --- |
| Máu cơ bản | 4.000 mỗi trụ |
| Tia laser | 116 sát thương vũ khí mỗi giây; tầm tấn công khoảng 28 m |
| Kháng đạn cơ bản | 20% |
| Thưởng Souls theo tài liệu | 1.000 Souls (Wiki chưa ghi rõ tính cho mỗi trụ hay cả cặp) |

- Không thể đỡ đòn (Parry) các đòn cận chiến của Base Guardian và cũng không thể headshot công trình này.
- Theo Wiki, Base Guardian có một hệ số kháng đạn riêng là -25% đối với sát thương từ tướng.
- Nhận thêm kháng đạn tùy theo số tướng phe tấn công ở gần: 40% nếu không có tướng nào, 20% nếu có một tướng và 0% nếu có từ hai tướng trở lên.
- Phá hủy cả cặp Base Guardian giúp Zipline của đội tấn công trên đường đó di chuyển nhanh hơn vĩnh viễn, tạo một đợt lính được tăng tốc trên Zipline và cho phép tấn công các Shrine.

## Shrine

| Chỉ số | Giá trị |
| --- | --- |
| Máu tối đa | Ban đầu 5.000 mỗi Shrine; Shrine còn lại tăng lên 10.000 |
| Kháng đạn cơ bản | 20% |
| Thưởng Souls theo tài liệu | 2.000 Souls |

- Tấn công Shrine từ khu vực bệ đặt Shrine có thể kích hoạt đòn phản công của Patron sau một khoảng trễ, gây sát thương lên kẻ địch ở gần.
- Shrine miễn nhiễm với sát thương gây ra từ bên ngoài khu vực bệ của nó.
- Ngoài kháng đạn cơ bản, Shrine có thêm 60% kháng đạn khi không có tướng phe tấn công ở gần. Lượng kháng đạn bổ sung này giảm 20 điểm phần trăm với mỗi tướng phe tấn công ở gần, về 0% khi có từ ba tướng trở lên.

**Phần thưởng:** phá hủy Shrine sẽ nâng cấp lính trên đường tương ứng thành lính cường hóa (Super Trooper), với +60% sát thương và +40% máu; đồng thời, đối phương nhận ít hơn 15% Souls thưởng khi tiêu diệt chúng. Bản cập nhật ngày 06/03/2026 của Valve cho biết chỉ cần phá hủy một Shrine là lính đường giữa cũng được nâng cấp, nhưng Wiki ghi nhận cơ chế ở đường giữa hoạt động chưa nhất quán. Điều kiện kích hoạt hiện tại của đường giữa chưa được kiểm chứng độc lập.

## Patron

![The Hidden King, một trong hai Patron, tại căn cứ](../images/patron-hidden-king.jpg)

![The Archmother, Patron còn lại, tại căn cứ](../images/patron-archmother.jpg)

*The Hidden King và The Archmother. Ảnh: Valve, trang Deadlock trên Steam.*

### Giai đoạn 1

- Máu cơ bản: 12.000. Từ phút 20:00, máu tối đa tăng thêm 250 mỗi phút.
- Theo số liệu trong tài liệu hướng dẫn, Patron hồi 120 máu mỗi giây sau 20 giây không tham gia giao tranh.
- **Tia laser:** gây 440 sát thương Spirit mỗi giây cộng thêm 5% máu của mục tiêu, giảm 10% kháng đạn và kháng Spirit, đồng thời tạo vùng cháy.

### Giai đoạn 2

- Sau giai đoạn đầu tiên, Patron suy yếu (Weakened Patron) hạ xuống hố. Nó có 12.000 máu cơ bản và được tăng 450 máu tối đa mỗi phút. Chưa xác nhận chính xác thời điểm bắt đầu tính mức tăng này.
- Miễn nhiễm với sát thương gây ra từ bên ngoài hố.
- **Xung sát thương:** gây 75 sát thương Spirit mỗi giây lên tối đa 3 kẻ địch ở gần.
- **Vụ nổ trong hố:** có thời gian hồi chiêu 15 giây, chuẩn bị trong 3,5 giây trước khi gây 300 sát thương Spirit cộng thêm 20% máu của mục tiêu.
- Mỗi tướng phòng thủ đứng trong hố ít nhất 2 giây giúp Patron giảm 50% sát thương phải nhận. Khi có từ hai tướng phòng thủ đáp ứng điều kiện này, Patron miễn nhiễm hoàn toàn với sát thương.

Phá hủy Patron suy yếu sẽ giúp đội tấn công giành chiến thắng.

Các tài liệu hiện có chưa nêu rõ phần sát thương theo phần trăm máu của tia laser và vụ nổ được tính dựa trên máu hiện tại hay máu tối đa của mục tiêu.

## Vì sao bắn công trình từ xa hoặc đẩy đường không có lính lại kém hiệu quả?

Có ba cơ chế phòng thủ riêng biệt cần phân biệt.

**1. Miễn nhiễm sát thương theo khoảng cách.** Lane Guardian cần có lính hoặc tướng phe tấn công trong phạm vi 24 m; Walker cần có kẻ địch trong phạm vi 22 m. Đây là các điều kiện theo khoảng cách, không phải tầm bắn của công trình.

**2. Cơ chế chống đánh lén công trình (Backdoor Protection).** Khi đợt lính của đội tấn công chưa tiến đủ sâu, công trình được bảo vệ sẽ nhận thêm 65% kháng sát thương từ tướng và hồi lại lượng máu đã mất trong thời gian được bảo vệ.

| Công trình | Hồi máu khi có Backdoor Protection |
| --- | --- |
| Walker | 65 máu mỗi giây |
| Base Guardian | 65 máu mỗi giây |
| Shrine | 65 máu mỗi giây |
| Patron | 75 máu mỗi giây |

- Với Walker, đợt lính đồng minh cần tiến đến công trình để vô hiệu hóa cơ chế bảo vệ. Với công trình trong căn cứ, việc đẩy Zipline của ít nhất một đường tiến đến căn cứ địch có thể vô hiệu hóa cơ chế này; lính không nhất thiết phải đứng sát từng công trình.
- Theo bản cập nhật ngày 22/05/2026, cơ chế bảo vệ sẽ có khoảng trễ 14 giây trước khi được kích hoạt trở lại kể từ lúc điều kiện vô hiệu hóa không còn được đáp ứng.
- Khả năng hồi máu của Backdoor Protection chỉ phục hồi lượng máu đã mất khi cơ chế bảo vệ đang hoạt động, tức chỉ hồi đến mức máu trước khi nhận sát thương trong trạng thái được bảo vệ. Cơ chế hồi máu tự nhiên ngoài giao tranh của Patron là một cơ chế riêng.
- Wiki chỉ ghi nhận Backdoor Protection của Lane Guardian trong chế độ Street Brawl. Bản gốc dẫn dữ liệu game có giá trị 65% cho Lane Guardian, nhưng riêng giá trị đó chưa đủ để khẳng định cơ chế này hoạt động trong trận đấu tiêu chuẩn.

**3. Kháng đạn theo khoảng cách (ranged armor).** Theo dữ liệu game được dẫn trong bản gốc, công trình nhận thêm kháng đạn khi người tấn công đứng càng xa, tối đa 100%. Cơ chế này không tăng kháng Spirit.

| Công trình | Khoảng cách bắt đầu tăng kháng đạn | Khoảng cách đạt kháng đạn tối đa |
| --- | --- | --- |
| Walker | 30 m | 51 m |
| Patron | 25 m | 51 m |

Các mốc khoảng cách trên được lấy từ dữ liệu game mà bản gốc dẫn nguồn và chưa được đối chiếu độc lập với build 6947. Chúng không làm mất hiệu lực của các điều kiện miễn nhiễm sát thương khác, chẳng hạn yêu cầu tấn công Patron suy yếu từ bên trong hố.

**Cách cộng dồn các loại kháng:** khi có nhiều hệ số kháng riêng biệt cùng tác dụng, lượng sát thương phải nhận được tính bằng phép nhân, không phải cộng trừ trực tiếp các phần trăm kháng. Ví dụ, Walker có -65% kháng sát thương theo thời gian và +65% kháng từ Backdoor Protection sẽ nhận 1,65 × 0,35 = 0,5775 lần lượng sát thương ban đầu (giảm 42,25% sát thương), trước khi tính thêm các hệ số liên quan khác.

## Sát thương của lính lên công trình

Bản cập nhật ngày 29/11/2026 bổ sung mức tăng sát thương của lính lên công trình theo thời gian trận đấu: từ +0% ở phút 10:00 đến +25% ở phút 30:00. Mức tăng này không áp dụng khi lính tấn công Patron.

Bản cập nhật này cũng tăng tỷ lệ Souls thưởng từ công trình được phân bổ cho các tướng ở gần từ 25% lên 40%. Phần Souls thưởng còn lại được chia cho cả đội. Không nên hiểu số Souls thưởng được liệt kê cho một công trình là lượng Souls mà mỗi người chơi đều nhận riêng.

## Mẹo thực chiến

- Đẩy một đợt lính lên trước khi tấn công các công trình nằm sau Lane Guardian để có thể vô hiệu hóa Backdoor Protection.
- Khi giao tranh gần Lane Guardian của địch, gây sát thương lên tướng phòng thủ trong phạm vi 15 m tính từ công trình có thể khiến Guardian chuyển sang tấn công bạn. Trao đổi chiêu thức ngoài phạm vi này giúp tránh kích hoạt cơ chế đổi mục tiêu đó, nhưng vẫn có thể nằm trong tầm bắn laser.
- Đỡ đòn cận chiến của Guardian để tạo khoảng thời gian ngắn có thể tấn công công trình.
- Nếu an toàn, hãy tiến gần Walker hơn khi bắn; sát thương vũ khí từ xa có thể bị giảm bởi kháng đạn theo khoảng cách.
- Khi tấn công Walker, việc có thêm người ở gần có thể kích hoạt cơ chế giảm sát thương vũ khí theo số lượng kẻ địch. Hãy phối hợp đẩy công trình thay vì tập trung quá đông một cách không cần thiết.
- Khi tấn công Patron suy yếu, hãy buộc các tướng phòng thủ rời khỏi hố để tránh việc họ giảm hoặc chặn hoàn toàn sát thương của đội bạn.

## Phạm vi và giới hạn kiểm chứng

Bài viết mô tả cơ chế trong trận đấu tiêu chuẩn của Deadlock vào cuối tháng 12/2026, không áp dụng cho Street Brawl hoặc các cơ chế đặc biệt của sự kiện tạm thời. Khi nguồn cộng đồng cũ mâu thuẫn với thông báo cập nhật chính thức, ưu tiên thông báo của Valve.

Bản gốc dẫn dữ liệu game từ build 6947 (22/12/2026) cho các chỉ số máu, kháng đạn cơ bản, kháng đạn theo khoảng cách, Backdoor Protection và sát thương Stomp. Nhiều giá trị đã được đối chiếu với Wiki và các thông báo cập nhật công khai, nhưng trong lần hiệu đính này chưa thể truy cập độc lập tệp dữ liệu gốc của đúng build đó và trang Deadlock Handbook đã được dẫn nguồn. Thời gian hồi chiêu chính xác của Stomp, các mốc kháng đạn theo khoảng cách, điều kiện nâng cấp lính đường giữa và một số công thức sát thương của Patron vẫn chưa được xác nhận. Các nguồn cộng đồng có thể sử dụng chung dữ liệu. Chưa thực hiện kiểm chứng trực tiếp trong trận đấu hoặc trong game.
