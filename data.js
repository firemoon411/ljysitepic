// ============================================================
// 李濬荣图片站 · 数据文件
// 加图片只要改最下面的 PHOTOS：把图片放进 photos/ 文件夹，再加一行。
// ============================================================

// 专辑（数据和封面来自 ljysite 音乐作品页）
// id 唯一；era 是分组（U-KISS / UNB / 个人 / OST / 合作 / MV 主演）
const ALBUMS = [
  {id: "mono-scandal", name: "Mono Scandal", date: "2014.06.02", era: "U-KISS", kind: "韩国 · 迷你专辑", cover: "img/covers/mono-scandal.webp"},
  {id: "uk-love-on-u", name: "Love On U", date: "2014.07.16", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-love-on-u.webp"},
  {id: "uk-head-up-high", name: "Head Up High / One Call Away", date: "2014.09.12", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-head-up-high.webp"},
  {id: "uk-sweetie", name: "Sweetie", date: "2014.12.17", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-sweetie.webp"},
  {id: "uk-always", name: "Always", date: "2015.01.23", era: "U-KISS", kind: "韩国 · 迷你专辑", cover: "img/covers/uk-always.webp"},
  {id: "uk-action", name: "Action", date: "2015.03.18", era: "U-KISS", kind: "日本 · 正规专辑", cover: "img/covers/uk-action.webp"},
  {id: "uk-stay-gold", name: "Stay Gold", date: "2015.09.09", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-stay-gold.webp"},
  {id: "uk-christmas-album", name: "The Christmas Album", date: "2015.12.23", era: "U-KISS", kind: "日本 · 迷你专辑", cover: "img/covers/uk-christmas-album.webp"},
  {id: "uk-kissing-to-feel", name: "Kissing to feel", date: "2016.02.24", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-kissing-to-feel.webp"},
  {id: "uk-one-shot-one-kill", name: "One Shot One Kill", date: "2016.03.23", era: "U-KISS", kind: "日本 · 正规专辑", cover: "img/covers/uk-one-shot-one-kill.webp"},
  {id: "uk-bokudake", name: "ぼくだけのヒーロー", date: "2016.03.27", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-bokudake.webp"},
  {id: "uk-stalker", name: "Stalker", date: "2016.06.07", era: "U-KISS", kind: "韩国 · 迷你专辑", cover: "img/covers/uk-stalker.webp"},
  {id: "uk-panic", name: "PaNiC!", date: "2016.11.16", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-panic.webp"},
  {id: "uk-u", name: "U-KISS Solo & Unit ALBUM", date: "2017.03.15", era: "U-KISS", kind: "日本 · 专辑", cover: "img/covers/uk-u.webp"},
  {id: "uk-only-ever-yours", name: "Only Ever Yours", date: "2017.07.05", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-only-ever-yours.webp"},
  {id: "uk-run-a-way", name: "Run a Way", date: "2017.09.06", era: "U-KISS", kind: "韩国 · OST", cover: "img/covers/uk-run-a-way.webp"},
  {id: "uk-fly", name: "Fly", date: "2017.10.11", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-fly.webp"},
  {id: "uk-ready-for-u", name: "Ready For U", date: "2017.12.26", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-ready-for-u.webp"},
  {id: "uk-link", name: "Link", date: "2018.03.21", era: "U-KISS", kind: "日本 · 正规专辑", cover: "img/covers/uk-link.webp"},
  {id: "uk-scandal", name: "Scandal", date: "2018.10.03", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-scandal.webp"},
  {id: "uk-glory", name: "Glory", date: "2018.12.12", era: "U-KISS", kind: "日本 · 正规专辑", cover: "img/covers/uk-glory.webp"},
  {id: "uk-yozora", name: "夜空に咲く花", date: "2020.07.29", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-yozora.webp"},
  {id: "uk-eyes-on-me", name: "EYES ON ME", date: "2020.10.21", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-eyes-on-me.webp"},
  {id: "uk-be-good", name: "Be good", date: "2021.09.22", era: "U-KISS", kind: "日本 · 单曲", cover: "img/covers/uk-be-good.webp"},
  {id: "boyhood", name: "Boyhood", date: "2018.04.07", era: "UNB", kind: "迷你专辑", cover: "img/covers/boyhood.webp"},
  {id: "black-heart", name: "Black Heart", date: "2018.06.28", era: "UNB", kind: "迷你专辑", cover: "img/covers/black-heart.webp"},
  {id: "unb-fancon-unme", name: "UNB Fan-Con「Let's Begin, UNMe」", date: "2018.08.01", era: "UNB", kind: "DVD", cover: "img/covers/unb-fancon-unme.webp"},
  {id: "phenomenal-world", name: "Phenomenal World", date: "2019.04.10", era: "个人", kind: "日本", cover: "img/covers/phenomenal-world.webp"},
  {id: "gallery", name: "Gallery", date: "2019.12.05", era: "个人", kind: "单曲专辑", cover: "img/covers/gallery.webp"},
  {id: "22", name: "22", date: "2020.01.22", era: "个人", kind: "日本迷你专辑", cover: "img/covers/22.webp"},
  {id: "amen", name: "Amen", date: "2020.10.07", era: "个人", kind: "数字单曲", cover: "img/covers/amen.webp"},
  {id: "last-dance", name: "Last Dance", date: "2025.09.22", era: "个人", kind: "迷你专辑", cover: "img/covers/last-dance.webp"},
  {id: "ost-farewell", name: "너라서 (Because It's You)", date: "2018.07.07", era: "OST", kind: "OST", cover: "img/covers/ost-farewell.webp"},
  {id: "ost-good-casting", name: "사랑하자 (Let's Make Love)", date: "2020.05.18", era: "OST", kind: "OST", cover: "img/covers/ost-good-casting.webp"},
  {id: "ost-please", name: "지쳐있을 너에게 (To You Who Will Be Tired)", date: "2020.12.08", era: "OST", kind: "OST", cover: "img/covers/ost-please.webp"},
  {id: "shax-malo", name: "MALO", date: "2021.05.07", era: "OST", kind: "SHAX", cover: "img/covers/shax-malo.webp"},
  {id: "shax-amen", name: "AMEN", date: "2021.06.18", era: "OST", kind: "SHAX", cover: "img/covers/shax-amen.webp"},
  {id: "shax-the-devil", name: "별자리 (Your Sign) (SHAX Ver.)", date: "2021.07.24", era: "OST", kind: "SHAX", cover: "img/covers/shax-the-devil.webp"},
  {id: "ost-imitation-album", name: "별자리 (Your Sign)", date: "2021.07.23", era: "OST", kind: "合唱", cover: "img/covers/ost-imitation-album.webp"},
  {id: "ost-my-old-story", name: "나의 옛날 이야기 (My Old Story)", date: "2021.07.10", era: "OST", kind: "合唱", cover: "img/covers/ost-my-old-story.webp"},
  {id: "luna-beautiful-breakup", name: "Beautiful Breakup", date: "2021.11.08", era: "OST", kind: "LUNA", cover: "img/covers/luna-beautiful-breakup.webp"},
  {id: "luna-love-paranoia", name: "Love Paranoia", date: "2021.11.29", era: "OST", kind: "LUNA", cover: "img/covers/luna-love-paranoia.webp"},
  {id: "luna-knight", name: "너의 밤이 되어줄게 (Let Me Be Your Knight)", date: "2021.12.20", era: "OST", kind: "LUNA", cover: "img/covers/luna-knight.webp"},
  {id: "luna-love-one-day", name: "Love One Day", date: "2022.01.03", era: "OST", kind: "个人", cover: "img/covers/luna-love-one-day.webp"},
  {id: "luna-rock-and-roll", name: "Rock & Roll Tonight", date: "2022.01.28", era: "OST", kind: "LUNA", cover: "img/covers/luna-rock-and-roll.webp"},
  {id: "luna-midnight-fantasy", name: "Midnight Fantasy", date: "2022.02.07", era: "OST", kind: "LUNA", cover: "img/covers/luna-midnight-fantasy.webp"},
  {id: "ost-butler", name: "다시 오늘 (A Fine Day)", date: "2022.12.22", era: "OST", kind: "OST", cover: "img/covers/ost-butler.webp"},
  {id: "ost-melo-movie", name: "Under Sunset", date: "2025.02.14", era: "OST", kind: "OST", cover: "img/covers/ost-melo-movie.webp"},
  {id: "collab-love-me", name: "Love Me", date: "2017.05.26", era: "合作", kind: "", cover: "img/covers/collab-love-me.webp"},
  {id: "collab-abstract", name: "Abstract", date: "2017.09.13", era: "合作", kind: "", cover: "img/covers/collab-abstract.webp"},
  {id: "collab-winter-wonderland", name: "Winter Wonderland", date: "2017.12.15", era: "合作", kind: "", cover: "img/covers/collab-winter-wonderland.webp"},
  {id: "collab-dont-know-why", name: "Don't Know Why", date: "2018.02.05", era: "合作", kind: "", cover: "img/covers/collab-dont-know-why.webp"},
  {id: "mv-im-chang-jung", name: "하루도 그대를 사랑하지 않은 적이 없었다", date: "2018.09.19", era: "MV 主演", kind: "MV", cover: "img/covers/mv-im-chang-jung.webp"},
  {id: "mv-laboum-im-yours", name: "불을 켜 (Turn It On)", date: "2018.12.05", era: "MV 主演", kind: "MV", cover: "img/covers/mv-laboum-im-yours.webp"},
  {id: "mv-rainbow-light", name: "Rainbow Light", date: "2025.07.15", era: "MV 主演", kind: "MV", cover: "img/covers/mv-rainbow-light.webp"}
];

// 出演角色（来自 ljysite 影视作品页，外加音乐剧）
// id 唯一；img 为空时显示占位方框
const ROLES = [
  {id: "more-painful-than-sadness", work: "比悲伤更痛", workEn: "More Painful than Sadness", role: "李允浩", date: "2017", type: "电影", img: ""},
  {id: "avengers-social-club", work: "付岩洞复仇者们", workEn: "Avengers Social Club", role: "李秀谦", date: "2017.10.11", type: "电视剧", img: "img/roles/role-avengers-social-club.webp"},
  {id: "goodbye-to-goodbye", work: "离别已别离", workEn: "Goodbye to Goodbye", role: "韩敏秀", date: "2018.05.26", type: "电视剧", img: ""},
  {id: "class-of-lies", work: "临时制先生", workEn: "Class of Lies", role: "柳范真", date: "2019.07.17", type: "电视剧", img: ""},
  {id: "good-casting", work: "Good Casting", workEn: "Good Casting", role: "姜宇元", date: "2020.04.27", type: "电视剧", img: ""},
  {id: "backstreet-rookie", work: "便利店新星", workEn: "Backstreet Rookie", role: "高中生", date: "2020.06.19", type: "电视剧", img: ""},
  {id: "please-don-t-meet-the-man", work: "拜托不要见那个男人", workEn: "Please Don't Meet the Man", role: "郑国锡", date: "2020.11.10", type: "电视剧", img: ""},
  {id: "imitation", work: "模仿", workEn: "Imitation", role: "权力", date: "2021.05.07", type: "电视剧", img: ""},
  {id: "d-p", work: "D.P：逃兵追缉令", workEn: "D.P.", role: "郑玄敏", date: "2021.08.27", type: "电视剧", img: ""},
  {id: "let-me-be-your-knight", work: "成为你的夜晚", workEn: "Let Me Be Your Knight", role: "尹泰仁", date: "2021.11.07", type: "电视剧", img: "img/roles/role-let-me-be-your-knight.webp"},
  {id: "love-and-leashes", work: "解禁男女", workEn: "Love and Leashes", role: "郑智厚", date: "2022.02.11", type: "电影", img: ""},
  {id: "may-i-help-you", work: "以一当百执事", workEn: "May I Help You", role: "金泰希", date: "2022.10.19", type: "电视剧", img: ""},
  {id: "mask-girl", work: "假面女郎", workEn: "Mask Girl", role: "崔步勇", date: "2023.08.18", type: "电视剧", img: ""},
  {id: "brave-citizen", work: "勇敢的市民", workEn: "Brave Citizen", role: "韩秀钢", date: "2023.10.25", type: "电影", img: ""},
  {id: "badland-hunters", work: "乌有之地", workEn: "Badland Hunters", role: "崔知关", date: "2024.01.26", type: "电影", img: ""},
  {id: "the-impossible-heir", work: "篡位", workEn: "The Impossible Heir", role: "强仁夏", date: "2024.02.28", type: "电视剧", img: ""},
  {id: "dreaming-of-a-freaking-fairy-tale", work: "我光明正大想成为灰姑娘", workEn: "Dreaming of a Freaking Fairy Tale", role: "文车民", date: "2024.05.31", type: "电视剧", img: ""},
  {id: "the-queen-who-crowns", work: "元敬", workEn: "The Queen Who Crowns", role: "世宗大王", date: "2025.01.06", type: "电视剧", img: ""},
  {id: "melo-movie", work: "我们的浪漫电影", workEn: "Melo Movie", role: "洪始俊", date: "2025.02.14", type: "电视剧", img: ""},
  {id: "when-life-gives-you-tangerines", work: "苦尽柑来遇见你", workEn: "When Life Gives You Tangerines", role: "朴英凡", date: "2025.03.07", type: "电视剧", img: ""},
  {id: "weak-hero-class-2", work: "弱美男英雄Class 2", workEn: "Weak Hero Class 2", role: "金成帝", date: "2025.04.25", type: "电视剧", img: ""},
  {id: "pump-up-the-healthy-love", work: "24小时健身俱乐部", workEn: "Pump Up the Healthy Love", role: "都贤重", date: "2025.04.30", type: "电视剧", img: ""},
  {id: "tokyo-taxi", work: "东京出租车", workEn: "Tokyo Taxi", role: "金荣基", date: "2025.10.29", type: "电影", img: ""},
  {id: "reborn-rookie", work: "新进社员姜会长", workEn: "Reborn Rookie", role: "黄浚炫 / 姜龙虎", date: "2026.05.30", type: "电视剧", img: ""},
  {id: "our-sticky-love", work: "我的荒糖恋爱", workEn: "Our Sticky Love", role: "海斗", date: "2026.08.07", type: "电视剧", img: ""},
  {id: "four-hands-two-sonatas", work: "四手联弹，两首奏鸣曲", workEn: "Four Hands, Two Sonatas", role: "崔正瑶", date: "2026.08.29", type: "电视剧", img: "img/roles/role-four-hands.webp"},
  {id: "sinner", work: "亲笔", workEn: "Sinner", role: "恩秀", date: "2026.10.07", type: "电影", img: ""},
  {id: "swag-age", work: "SWAG AGE：呐喊，朝鲜！", workEn: "SWAG AGE", role: "洪团", date: "2019.06.18", type: "音乐剧", img: "img/covers/musical-swag-age.webp"}
];

// 活动 / 采访 / 杂志
// type：活动 | 采访 | 杂志；sub 是小分类（演唱会、见面会、签售会、发布会、颁奖典礼、画报……）
// dates：这个活动的所有日期（巡演等多天的写多个）
// 演唱会 / 见面会 / 签售会 / 发布会 / 颁奖典礼来自 ljysite 日历；标题带「示例」的是假数据
const ACTS = [
  {id: "a201407161", type: "活动", sub: "演唱会", title: "U-KISS 日本巡演 Memories", dates: ["2014-07-16", "2014-07-21", "2014-07-23", "2014-07-25", "2014-07-27", "2014-08-03", "2014-08-05", "2014-08-09", "2014-08-10", "2014-08-16", "2014-08-19", "2014-08-20", "2014-08-22", "2014-08-23", "2014-08-24", "2014-08-26", "2014-08-27", "2014-08-31"]},
  {id: "a201409121", type: "活动", sub: "演唱会", title: "U-KISS 日本武道馆演唱会", dates: ["2014-09-12"]},
  {id: "a201409211", type: "活动", sub: "演唱会", title: "U-KISS 欧洲巡演 · 莫斯科", dates: ["2014-09-21"]},
  {id: "a201409241", type: "活动", sub: "演唱会", title: "U-KISS 欧洲巡演 · 伦敦", dates: ["2014-09-24"]},
  {id: "a201409281", type: "活动", sub: "演唱会", title: "U-KISS 欧洲巡演 · 巴黎", dates: ["2014-09-28"]},
  {id: "a201508161", type: "活动", sub: "演唱会", title: "U-KISS 日本巡演 Action", dates: ["2015-08-16", "2015-08-18", "2015-08-19", "2015-08-22", "2015-08-24", "2015-08-25", "2015-08-27", "2015-08-28", "2015-08-30"]},
  {id: "a201612021", type: "活动", sub: "演唱会", title: "U-KISS 日本巡演 5 周年", dates: ["2016-12-02", "2016-12-04", "2016-12-09", "2016-12-10", "2016-12-15", "2016-12-23", "2016-12-25"]},
  {id: "a201709271", type: "活动", sub: "发布会", title: "《付岩洞复仇者们》制作发表会", dates: ["2017-09-27"]},
  {id: "a201709301", type: "活动", sub: "演唱会", title: "U-KISS 日本巡演 Stay with U", dates: ["2017-09-30", "2017-10-07", "2017-10-09"]},
  {id: "a201711201", type: "活动", sub: "见面会", title: "U-KISS 韩国见面会 KISS HOLIC", dates: ["2017-11-20", "2017-11-21"]},
  {id: "a201712091", type: "活动", sub: "演唱会", title: "U-KISS 东京特别演唱会", dates: ["2017-12-09"]},
  {id: "a201803031", type: "活动", sub: "见面会", title: "UNB 首次见面会 · 首尔", dates: ["2018-03-03"]},
  {id: "a201804131", type: "活动", sub: "签售会", title: "UNB《Boyhood》签售会", dates: ["2018-04-13", "2018-04-14", "2018-04-20", "2018-04-27", "2018-04-28", "2018-04-29", "2018-05-04", "2018-05-05", "2018-05-06"]},
  {id: "a201804221", type: "活动", sub: "见面会", title: "UNB 日本见面会 · 大阪 Zepp Namba", dates: ["2018-04-22"]},
  {id: "a201804231", type: "活动", sub: "见面会", title: "UNB 日本见面会 · 名古屋 Zepp Nagoya", dates: ["2018-04-23"]},
  {id: "a201804251", type: "活动", sub: "见面会", title: "UNB 日本见面会 · 东京 Zepp Tokyo", dates: ["2018-04-25"]},
  {id: "a201805231", type: "活动", sub: "发布会", title: "《离别已别离》制作发表会", dates: ["2018-05-23"]},
  {id: "a201806091", type: "活动", sub: "见面会", title: "UNB 见面会 · 曼谷", dates: ["2018-06-09"]},
  {id: "a201806281", type: "活动", sub: "见面会", title: "UNB《Black Heart》回归 Showcase", dates: ["2018-06-28"]},
  {id: "a201806291", type: "活动", sub: "签售会", title: "UNB《Black Heart》签售会", dates: ["2018-06-29", "2018-06-30", "2018-07-13", "2018-07-14", "2018-07-15", "2018-07-20", "2018-07-21", "2018-07-22", "2018-07-27", "2018-07-28", "2018-07-29"]},
  {id: "a201807011", type: "活动", sub: "见面会", title: "UNB 首次 Fan-Con「Let's Begin, UNMe」· 首尔", dates: ["2018-07-01"]},
  {id: "a201807061", type: "活动", sub: "演唱会", title: "UNB 日本 1st 演唱会 · 东京", dates: ["2018-07-06"]},
  {id: "a201807081", type: "活动", sub: "演唱会", title: "UNB 日本 1st 演唱会 · 大阪", dates: ["2018-07-08"]},
  {id: "a201808051", type: "活动", sub: "签售会", title: "UNB Fan-Con DVD 签售会", dates: ["2018-08-05"]},
  {id: "a201809191", type: "活动", sub: "见面会", title: "UNB 见面会（与 UNI.T）", dates: ["2018-09-19"]},
  {id: "a201809221", type: "活动", sub: "演唱会", title: "UNB 日本 2nd 演唱会 · 大阪", dates: ["2018-09-22"]},
  {id: "a201809281", type: "活动", sub: "演唱会", title: "UNB 日本 2nd 演唱会 · 东京", dates: ["2018-09-28"]},
  {id: "a201811281", type: "活动", sub: "颁奖典礼", title: "韩国文化演艺大赏", dates: ["2018-11-28"], note: "电视剧部门最佳新人奖（《离别已别离》）"},
  {id: "a201812301", type: "活动", sub: "颁奖典礼", title: "MBC 演技大赏", dates: ["2018-12-30"], note: "最佳新人奖（《离别已别离》）"},
  {id: "a201901251", type: "活动", sub: "演唱会", title: "UNB 日本告别演唱会 · 大阪", dates: ["2019-01-25"]},
  {id: "a201901271", type: "活动", sub: "演唱会", title: "UNB 日本告别演唱会 · 东京", dates: ["2019-01-27"]},
  {id: "a201902041", type: "活动", sub: "演唱会", title: "个人 Showcase · 东京", dates: ["2019-02-04"]},
  {id: "a201904061", type: "活动", sub: "见面会", title: "个人 1st Event ～Phenomenal World～ · 大阪", dates: ["2019-04-06"]},
  {id: "a201904081", type: "活动", sub: "见面会", title: "个人 1st Event ～Phenomenal World～ · 东京", dates: ["2019-04-08"]},
  {id: "a201907161", type: "活动", sub: "发布会", title: "《临时制先生》制作发表会", dates: ["2019-07-16"]},
  {id: "a201909221", type: "活动", sub: "见面会", title: "秀贤 & Jun 见面会 · 首尔", dates: ["2019-09-22", "2019-09-23"]},
  {id: "a202004221", type: "活动", sub: "发布会", title: "《Good Casting》线上制作发表会", dates: ["2020-04-22"]},
  {id: "a202011101", type: "活动", sub: "发布会", title: "《拜托不要见那个男人》制作发表会", dates: ["2020-11-10"]},
  {id: "a202101111", type: "活动", sub: "颁奖典礼", title: "第 5 届韩国音乐剧大奖", dates: ["2021-01-11"], note: "新人奖（《SWAG AGE：呐喊，朝鲜！》）"},
  {id: "a202105071", type: "活动", sub: "发布会", title: "《模仿》线上制作发表会", dates: ["2021-05-07"]},
  {id: "a202111041", type: "活动", sub: "发布会", title: "《成为你的夜晚》制作发表会", dates: ["2021-11-04"]},
  {id: "a202112021", type: "活动", sub: "颁奖典礼", title: "Asia Artist Awards 2021", dates: ["2021-12-02"], note: "Best Choice 演员奖"},
  {id: "a202202081", type: "活动", sub: "发布会", title: "《解禁男女》制作报告会", dates: ["2022-02-08"]},
  {id: "a202210191", type: "活动", sub: "发布会", title: "《以一当百执事》制作发表会", dates: ["2022-10-19"]},
  {id: "a202212131", type: "活动", sub: "颁奖典礼", title: "Asia Artist Awards 2022 · 名古屋", dates: ["2022-12-13"], note: "最佳演员奖（《以一当百执事》）"},
  {id: "a202306031", type: "活动", sub: "见面会", title: "个人见面会「开学典礼」· 首尔", dates: ["2023-06-03"]},
  {id: "a202309211", type: "活动", sub: "发布会", title: "《勇敢的市民》制作报告会", dates: ["2023-09-21"]},
  {id: "a202312141", type: "活动", sub: "颁奖典礼", title: "Asia Artist Awards 2023 · 马尼拉", dates: ["2023-12-14"], note: "最佳演技奖（《勇敢的市民》《假面女郎》）"},
  {id: "a202401161", type: "活动", sub: "发布会", title: "《乌有之地》制作报告会", dates: ["2024-01-16"]},
  {id: "a202402261", type: "活动", sub: "发布会", title: "《篡位》制作发表会", dates: ["2024-02-26"]},
  {id: "a202405291", type: "活动", sub: "发布会", title: "《我光明正大想成为灰姑娘》制作发表会", dates: ["2024-05-29"]},
  {id: "a202410061", type: "活动", sub: "见面会", title: "粉丝活动「约定」· 横滨", dates: ["2024-10-06"]},
  {id: "a202502121", type: "活动", sub: "发布会", title: "《我们的浪漫电影》制作发表会", dates: ["2025-02-12"]},
  {id: "a202504211", type: "活动", sub: "发布会", title: "《弱美男英雄Class 2》制作发表会", dates: ["2025-04-21"]},
  {id: "a202504291", type: "活动", sub: "发布会", title: "《24小时健身俱乐部》制作发表会", dates: ["2025-04-29"]},
  {id: "a202505101", type: "活动", sub: "见面会", title: "个人见面会 THE MOMENT · 东京", dates: ["2025-05-10"]},
  {id: "i-sample-2", type: "采访", sub: "文字采访", title: "示例采访 · 《24小时健身俱乐部》终映", dates: ["2025-06-10"], note: "示例数据"},
  {id: "a202507191", type: "活动", sub: "见面会", title: "个人见面会 Scene by JUNYOUNG · 首尔", dates: ["2025-07-19", "2025-07-20"]},
  {id: "a202507271", type: "活动", sub: "见面会", title: "个人见面会 · 台北", dates: ["2025-07-27"]},
  {id: "a202508021", type: "活动", sub: "见面会", title: "个人见面会 · 澳门", dates: ["2025-08-02"]},
  {id: "a202508161", type: "活动", sub: "见面会", title: "个人见面会 · 雅加达（已取消）", dates: ["2025-08-16"]},
  {id: "a202508301", type: "活动", sub: "见面会", title: "个人见面会 · 吉隆坡", dates: ["2025-08-30"]},
  {id: "a202509111", type: "活动", sub: "颁奖典礼", title: "《玩什么好呢》80 年代 MBC 首尔歌谣祭", dates: ["2025-09-11"], note: "大赏、人气奖"},
  {id: "m-sample-1", type: "杂志", sub: "画报", title: "示例杂志 · 2025 年 10 月号", dates: ["2025-09-20"], note: "示例数据，替换成真实杂志名"},
  {id: "i-sample-1", type: "采访", sub: "视频采访", title: "示例采访 · 《Last Dance》回归", dates: ["2025-09-23"], note: "示例数据，替换成真实采访"},
  {id: "a202509261", type: "活动", sub: "签售会", title: "《LAST DANCE》签售会（MAKESTAR，面对面 + 视频）", dates: ["2025-09-26"]},
  {id: "a202509281", type: "活动", sub: "签售会", title: "《LAST DANCE》签售会（JJMUZE，面对面 + 视频）", dates: ["2025-09-28"]},
  {id: "a202510101", type: "活动", sub: "签售会", title: "《LAST DANCE》签售会（fromm，面对面 + 视频）", dates: ["2025-10-10"]},
  {id: "a202510111", type: "活动", sub: "签售会", title: "《LAST DANCE》签售会（Ktown4U，面对面 + 视频）", dates: ["2025-10-11"]},
  {id: "a202511011", type: "活动", sub: "见面会", title: "安可见面会 Scene by JUNYOUNG : Another Scene · 首尔", dates: ["2025-11-01"]},
  {id: "a202512061", type: "活动", sub: "颁奖典礼", title: "Asia Artist Awards 2025 · 高雄", dates: ["2025-12-06"], note: "最佳演员奖"},
  {id: "a202512291", type: "活动", sub: "颁奖典礼", title: "APAN Star Awards", dates: ["2025-12-29"], note: "优秀演技奖（《苦尽柑来遇见你》《24小时健身俱乐部》）"},
  {id: "a202512311", type: "活动", sub: "颁奖典礼", title: "KBS 演技大赏", dates: ["2025-12-31"], note: "迷你剧优秀奖、人气奖、最佳情侣奖（《24小时健身俱乐部》）"},
  {id: "a202605281", type: "活动", sub: "发布会", title: "《新进社员姜会长》制作发表会", dates: ["2026-05-28"]},
  {id: "a202608251", type: "活动", sub: "发布会", title: "《四手联弹，两首奏鸣曲》线上制作发表会", dates: ["2026-08-25"]}
];

// 图片
// src：图片地址（建议放 photos/年份/ 下面，例如 'photos/2025/last-dance-01.webp'）；为空时显示占位图
// date：拍摄 / 发布日期 YYYY-MM-DD，决定它出现在日历哪一天
// album / role / act：填上面对应的 id，可以只填一个，也可以都不填
// part：小类。专辑：概念照 / 打歌舞台 / 签售 / 幕后花絮；角色：剧照 / 海报 / 片场花絮 / 宣传照；
//      活动：现场 / 后台 / 官方照 / 媒体照片（小类列表在下面 SUBS 里改）
// tags：标签，只记造型和场景（眼镜、帽子、西装……），可以写多个，页面会自动汇总成筛选按钮
// by：谁发的：本人 / 好友 / 官方 / 媒体 / 粉丝
// from：发在哪 / 具体是谁（本人填平台，如 "X"；其他填账号或媒体名，如 "MBC 官方"、"Newsen"）
// cap：一句话说明；source：原帖或出处链接（可选）
// 常用标签：标签页会一直显示这些（没有图片的显示灰色）；图片里写了别的标签也会自动出现
// 标签只记造型和场景，图片类型用小类 part
const TAG_PRESET = ["眼镜", "帽子", "画画", "西装", "校服", "黑发", "舞台", "红毯", "自拍"];

// 小类列表：专辑 / 角色 / 活动详情页里按这个顺序显示
const SUBS = {
  album: ["概念照", "打歌舞台", "签售", "幕后花絮"],
  role: ["剧照", "海报", "片场花絮", "宣传照"],
  act: ["现场", "后台", "官方照", "媒体照片"]
};

// 每张照片一行，行尾都带逗号；新照片粘贴在最后的 ]; 上面
const PHOTOS = [
  // ---- 本人 X 照片（2026-12-15 起用户提供，日期由用户提供，或按帖子 ID 换算成韩国时间）----
  {id: "x20260209", src: "photos/2026/x-20260209.webp", date: "2026-02-09", by: "本人", from: "X", tags: [], cap: "X 发帖（风景）"},
  {id: "x20260302", src: "photos/2026/x-20260302.webp", date: "2026-03-02", by: "本人", from: "X", tags: ["自拍"], cap: "X 发帖（没有配文）", source: "https://x.com/1ee_Jun_Yxxng/status/2028414944866374063"},
  {id: "x20260121", src: "photos/2026/x-20260121.webp", date: "2026-01-21", by: "本人", from: "X", tags: [], cap: "生日蛋糕"},
  {id: "x20260113", src: "photos/2026/x-20260113.webp", date: "2026-01-13", by: "本人", from: "X", tags: ["西装"], cap: "后台候场（白色西装）"},
  {id: "x20260101", src: "photos/2026/x-20260101.webp", date: "2026-01-01", by: "本人", from: "X", tags: ["画画"], cap: "新年手绘（马年手账）"},
  {id: "x20251208", src: "photos/2025/x-20251208.webp", date: "2025-12-08", by: "本人", from: "X", tags: [], cap: "拍摄现场（黑白）"},
  {id: "x20251028", src: "photos/2025/x-20251028.webp", date: "2025-10-28", by: "本人", from: "X", tags: [], cap: "摄影棚里比耶"},
  {id: "x20251006", src: "photos/2025/x-20251006.webp", date: "2025-10-06", by: "本人", from: "X", tags: [], cap: "中秋节（饭桌上拿着手机）"},
  {id: "x20250928", src: "photos/2025/x-20250928.webp", date: "2025-09-28", by: "本人", from: "X", tags: ["自拍"], cap: "躺着比耶自拍"},
  {id: "x20250928_2", src: "photos/2025/x-20250928-2.webp", date: "2025-09-28", by: "本人", from: "X", tags: ["自拍"], cap: "车里自拍"},
  {id: "x20250911", src: "photos/2025/x-20250911.webp", date: "2025-09-11", by: "本人", from: "X", tags: [], cap: "拿着零食比耶"},
  {id: "x20250820", src: "photos/2025/x-20250820.webp", date: "2025-08-20", by: "本人", from: "X", tags: ["眼镜"], cap: "教室里（戴眼镜）"},
  {id: "x20250828", src: "photos/2025/x-20250828.webp", date: "2025-08-28", by: "本人", from: "X", tags: [], cap: "小狗（瞪眼比赛开始）"},
  {id: "x20240528", src: "photos/2024/x-20240528.webp", date: "2024-05-28", by: "本人", from: "X", tags: [], cap: "街头"},
  {id: "x20240618", src: "photos/2024/x-20240618.webp", date: "2024-06-18", by: "本人", from: "X", tags: ["自拍", "西装"], cap: "片场自拍（黑色西装）"},
  {id: "x20240618_2", src: "photos/2024/x-20240618-2.webp", date: "2024-06-18", by: "本人", from: "X", tags: ["自拍", "西装"], cap: "大厅自拍（西装）"},
  {id: "x20240701", src: "photos/2024/x-20240701.webp", date: "2024-07-01", by: "本人", from: "X", tags: ["自拍"], cap: "健身房对镜自拍（头顶毛巾）"},
  {id: "x20240703", src: "photos/2024/x-20240703.webp", date: "2024-07-03", by: "本人", from: "X", tags: ["自拍"], cap: "围巾自拍"},
  {id: "x20240703_2", src: "photos/2024/x-20240703-2.webp", date: "2024-07-03", by: "本人", from: "X", tags: [], cap: "户外（白衬衫领带）"},
  {id: "x20240706", src: "photos/2024/x-20240706.webp", date: "2024-07-06", by: "本人", from: "X", tags: ["帽子"], cap: "练习室（墨镜帽子）"},
  {id: "x20240721", src: "photos/2024/x-20240721.webp", date: "2024-07-21", by: "本人", from: "X", tags: ["帽子"], cap: "涂鸦墙前比耶（墨镜帽子）"},
  {id: "x20240802", src: "photos/2024/x-20240802.webp", date: "2024-08-02", by: "本人", from: "X", tags: [], cap: "地铁站台阶上坐着（拍摄造型）"},
  {id: "x20240802_2", src: "photos/2024/x-20240802-2.webp", date: "2024-08-02", by: "本人", from: "X", tags: ["西装"], cap: "灰色西装挥手"},
  {id: "x20240827", src: "photos/2024/x-20240827.webp", date: "2024-08-27", by: "本人", from: "X", tags: [], cap: "四叶草"},
  {id: "x20240829", src: "photos/2024/x-20240829.webp", date: "2024-08-29", by: "本人", from: "X", tags: ["自拍"], cap: "头巾墨镜自拍"},
  {id: "x20241007", src: "photos/2024/x-20241007.webp", date: "2024-10-07", by: "本人", from: "X", tags: ["自拍"], cap: "电梯对镜自拍（墨镜）"},
  {id: "x20241024", src: "photos/2024/x-20241024.webp", date: "2024-10-24", by: "本人", from: "X", tags: ["帽子"], cap: "江边"},
  {id: "x20241031", src: "photos/2024/x-20241031.webp", date: "2024-10-31", by: "本人", from: "X", tags: [], cap: "条纹 T 恤"},
  {id: "x20241031_2", src: "photos/2024/x-20241031-2.webp", date: "2024-10-31", by: "本人", from: "X", tags: [], cap: "抱着白色小狗"},
  {id: "x20250121", src: "photos/2025/x-20250121.webp", date: "2025-01-21", by: "本人", from: "X", tags: ["自拍", "眼镜", "帽子"], cap: "黑白自拍（眼镜帽子）"},
  {id: "x20250224", src: "photos/2025/x-20250224.webp", date: "2025-02-24", by: "本人", from: "X", tags: [], cap: "海边影子"},
  {id: "x20250224_2", src: "photos/2025/x-20250224-2.webp", date: "2025-02-24", by: "本人", from: "X", tags: ["帽子"], cap: "海边背影（帽子）"},
  {id: "x20250318", src: "photos/2025/x-20250318.webp", date: "2025-03-18", by: "本人", from: "X", tags: [], cap: "窗边看海"},
  {id: "x20250428", src: "photos/2025/x-20250428.webp", date: "2025-04-28", by: "本人", from: "X", tags: ["自拍", "眼镜"], cap: "戴眼镜自拍"},
  {id: "x20250505", src: "photos/2025/x-20250505.webp", date: "2025-05-05", by: "本人", from: "X", tags: ["自拍", "帽子"], cap: "高楼下比耶（墨镜帽子）"},
  {id: "x20250516", src: "photos/2025/x-20250516.webp", date: "2025-05-16", by: "本人", from: "X", tags: ["帽子"], cap: "店里（黄 T 恤 墨镜）"},
  {id: "x20250516_2", src: "photos/2025/x-20250516-2.webp", date: "2025-05-16", by: "本人", from: "X", tags: ["自拍", "帽子"], cap: "对镜自拍（黄 T 恤 帽子）"},
];
