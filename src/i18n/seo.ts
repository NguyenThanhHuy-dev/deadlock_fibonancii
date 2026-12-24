import type { Lang } from '../i18n';

export interface Seo { title: string; description: string }

// Search result text, keyed by page path. A title here is complete: no site name is appended.
export const seo: Record<Lang, Record<string, Seo>> = {
  en: {
    "": { title: "Deadlock Guide: Heroes, Builds, Items & Tier List", description: "Explore Deadlock hero abilities, community builds, item stats, tier lists by win rate, an interactive map, gameplay guides and player stats." },
    "basics/": { title: "How to Play Deadlock: Beginner Guide", description: "Learn how Deadlock works: match objectives, game modes, lanes, Souls and buying items from the Curiosity Shop." },
    "macro/": { title: "Deadlock Macro Guide: Laning & Objectives", description: "Learn how to play the lane, rotate in the mid game, control objectives and make decisions when your team is behind in Deadlock." },
    "timings/": { title: "Deadlock Timings: Camps, Soul Urn & Mid-Boss", description: "Check spawn and respawn timings for camps, buffs, the Soul Urn and Mid-Boss throughout a Deadlock match." },
    "map/": { title: "Deadlock Interactive Map: Lanes, Camps & Objectives", description: "Explore the interactive Deadlock map with lanes, jungle camps, shops and objectives. Filter by match time, zoom in and switch team views." },
    "heroes/": { title: "Deadlock Heroes: Hero List, Abilities & Difficulty", description: "Browse all playable Deadlock heroes, explore their abilities and filter by difficulty. Search by hero or ability name." },
    "items/": { title: "Deadlock Items: Stats, Prices & Upgrade Paths", description: "Find Deadlock items by name, effect, category or price. Compare stats, item components and upgrade paths, including mode-specific and event items." },
    "tiers/": { title: "Deadlock Tier List: Hero Win Rates by Rank", description: "Compare Deadlock heroes by win rate, pick rate and match count. Filter the tier list by game mode and rank using real match data." },
    "tracker/": { title: "Deadlock Player Tracker: Rank, Stats & Matches", description: "Look up Deadlock players by Steam name, SteamID or profile link. View rank, win rate, KDA, most-played heroes and match history." },
    "patches/": { title: "Deadlock Patch Notes & Updates", description: "Read recent official Deadlock patch notes from Valve, including gameplay updates, balance changes, new content and bug fixes." },
    "posts/": { title: "Deadlock Guides: Gameplay, Counters & Tips", description: "Explore Deadlock guides on counter items, hero roles, last hitting, Mid-Boss, Soul Urn and defensive structures, plus gameplay fact checks." },
    "posts/counter-healing/": { title: "Deadlock Anti-Heal Items: How to Counter Healing", description: "Compare Deadlock anti-heal items and learn which to buy based on your damage type and the enemy's healing." },
    "posts/counter-threats/": { title: "Deadlock Counter Items: What to Buy and When", description: "Choose Deadlock counter items for heavy weapon damage, Spirit burst, crowd control, mobile heroes and channelled abilities." },
    "posts/hero-roles/": { title: "Deadlock Hero Roles: 44 Heroes by Playstyle", description: "Explore six playstyle groups for 44 Deadlock heroes, with their typical roles, difficulty levels and reasons for each grouping." },
    "posts/last-hitting/": { title: "Deadlock Last Hit & Deny Guide: Secure Your Souls", description: "Learn how Trooper Souls are split, how to secure and deny Soul orbs, and when gunshots or melee attacks finish Troopers." },
    "posts/map-sounds-and-alerts/": { title: "Deadlock Map Sounds & Alerts: Confirmed Mechanics", description: "Check what is confirmed about Bell Tower, Sinner's Sacrifice, Soul Urn, footstep alerts and crouch-walking in Deadlock." },
    "posts/mid-boss/": { title: "Deadlock Mid-Boss Guide: Rejuvenator & Timing", description: "Learn Mid-Boss spawn timing, rewards, Rejuvenator mechanics and how to contest the crystal with your team in Deadlock." },
    "posts/objectives/": { title: "Deadlock Objectives: Guardians, Walkers, Shrines & Patron", description: "Learn Guardian, Walker, Base Guardian, Shrine and Patron mechanics: aggro, health, damage resistance, ranged armor and Backdoor Protection." },
    "posts/soul-urn/": { title: "Deadlock Soul Urn Guide: Timing & Delivery", description: "Learn when the Soul Urn spawns, how to carry and deliver it, what it rewards and how to contest it with your team." },
  },
  vi: {
    "": { title: "Cẩm nang Deadlock: Tướng, trang bị và tier list", description: "Cẩm nang Deadlock tiếng Việt: kỹ năng, cách lên đồ, trang bị, tier list theo tỉ lệ thắng, bản đồ tương tác, hướng dẫn và tra cứu người chơi." },
    "basics/": { title: "Cách chơi Deadlock: Hướng dẫn cho người mới", description: "Tìm hiểu cách chơi Deadlock từ cơ bản: mục tiêu trận đấu, chế độ chơi, các đường, cách kiếm Souls và mua trang bị." },
    "macro/": { title: "Macro Deadlock: Đi đường và kiểm soát mục tiêu", description: "Hướng dẫn macro trong Deadlock: đi đường, đảo đường giữa trận, kiểm soát mục tiêu và cách xử lý khi đội đang thua thiệt về Souls." },
    "timings/": { title: "Mốc thời gian Deadlock: Bãi quái, Soul Urn, Mid-Boss", description: "Tra cứu thời điểm xuất hiện và chu kỳ tái xuất hiện của bãi quái, bùa lợi, Soul Urn và Mid-Boss trong Deadlock." },
    "map/": { title: "Bản đồ Deadlock tương tác: Bãi quái và mục tiêu", description: "Khám phá bản đồ Deadlock: các đường, bãi quái, cửa hàng và mục tiêu. Lọc theo phút trong trận, phóng to và xoay bản đồ theo phe." },
    "heroes/": { title: "Danh sách tướng Deadlock: Kỹ năng và độ khó", description: "Tra cứu danh sách tướng Deadlock, kỹ năng và độ khó. Tìm theo tên tướng hoặc tên kỹ năng để chọn tướng phù hợp với lối chơi." },
    "items/": { title: "Trang bị Deadlock: Giá, chỉ số và nâng cấp", description: "Tra cứu trang bị Deadlock theo tên, hiệu ứng, nhóm hoặc giá. Xem chỉ số, trang bị thành phần, hướng nâng cấp và trang bị sự kiện." },
    "tiers/": { title: "Tier list Deadlock: Tỉ lệ thắng theo rank", description: "Xem tier list tướng Deadlock theo tỉ lệ thắng, tỉ lệ chọn và số trận. Lọc theo chế độ Standard, Ranked, Street Brawl và bậc xếp hạng." },
    "tracker/": { title: "Tra cứu người chơi Deadlock: Rank, KDA, lịch sử đấu", description: "Tra cứu người chơi Deadlock theo tên Steam, SteamID hoặc link hồ sơ. Xem rank, tỉ lệ thắng, KDA, tướng thường chơi và lịch sử đấu." },
    "patches/": { title: "Bản cập nhật Deadlock: Patch notes mới nhất", description: "Theo dõi các bản cập nhật Deadlock từ Valve: thay đổi cân bằng, nội dung mới và sửa lỗi. Nội dung patch notes bằng tiếng Anh." },
    "posts/": { title: "Hướng dẫn Deadlock: Khắc chế, cơ chế và mẹo chơi", description: "Đọc hướng dẫn Deadlock tiếng Việt: trang bị khắc chế, vai trò tướng, last hit, Mid-Boss, Soul Urn, công trình phòng thủ và kiểm chứng cơ chế." },
    "posts/counter-healing/": { title: "Khắc chế hồi máu trong Deadlock: Trang bị anti-heal", description: "So sánh trang bị giảm hồi máu trong Deadlock và chọn anti-heal phù hợp với lối gây sát thương của bạn và khả năng hồi máu của địch." },
    "posts/counter-threats/": { title: "Trang bị khắc chế Deadlock: Nên mua gì và khi nào", description: "Chọn trang bị khắc chế trong Deadlock để đối phó với sát thương vũ khí, dồn sát thương Spirit, khống chế, tướng cơ động và kỹ năng duy trì." },
    "posts/hero-roles/": { title: "Phân loại 44 tướng Deadlock theo vai trò và lối chơi", description: "Phân loại 44 tướng Deadlock theo sáu nhóm lối chơi, kèm vai trò, độ khó và lý do xếp từng tướng vào nhóm." },
    "posts/last-hitting/": { title: "Last hit và deny trong Deadlock: Bảo toàn và cướp Souls", description: "Tìm hiểu cách chia Souls từ lính, cách bảo toàn và cướp cầu Souls, cũng như vai trò của đòn bắn và đòn cận chiến khi last hit." },
    "posts/map-sounds-and-alerts/": { title: "Âm thanh và cảnh báo trong Deadlock: Cơ chế đã xác nhận", description: "Kiểm chứng cơ chế âm thanh và cảnh báo liên quan đến Bell Tower, Sinner's Sacrifice, Soul Urn, biểu tượng bước chân và di chuyển khi cúi người." },
    "posts/mid-boss/": { title: "Mid-Boss Deadlock: Thời điểm, Rejuvenator và tranh chấp", description: "Tìm hiểu thời điểm Mid-Boss xuất hiện, phần thưởng, cơ chế Rejuvenator và cách phối hợp tranh chấp tinh thể trong Deadlock." },
    "posts/objectives/": { title: "Công trình Deadlock: Guardian, Walker, Shrine và Patron", description: "Tìm hiểu Guardian, Walker, Base Guardian, Shrine và Patron: cơ chế đổi mục tiêu, máu, kháng sát thương và Backdoor Protection." },
    "posts/soul-urn/": { title: "Soul Urn trong Deadlock: Thời điểm và cách giao", description: "Tìm hiểu thời điểm Soul Urn xuất hiện, cách vận chuyển, giao Soul Urn, phần thưởng và cách phối hợp tranh chấp trong Deadlock." },
  },
};

export const heroSeo = (lang: Lang, name: string): Seo => lang === 'en'
  ? { title: `${name} Build, Abilities & Counters | Deadlock`, description: `Explore ${name}'s abilities, upgrade order, popular items, community builds, difficult matchups and good teammates in Deadlock.` }
  : { title: `${name} Deadlock: Cách lên đồ, kỹ năng và khắc chế`, description: `Hướng dẫn ${name} trong Deadlock: kỹ năng, thứ tự nâng chiêu, trang bị thường dùng, build cộng đồng, tướng khắc chế và phối hợp tốt.` };

export const patchSeo = (lang: Lang, title: string, date: string): Seo => lang === 'en'
  ? { title: `${title} | Deadlock Patch Notes`, description: `Read the official Deadlock patch notes for ${title}, published by Valve on ${date}.` }
  : { title: `${title} | Cập nhật Deadlock`, description: `Xem nội dung bản cập nhật Deadlock ${title}, do Valve công bố ngày ${date} (tiếng Anh).` };
