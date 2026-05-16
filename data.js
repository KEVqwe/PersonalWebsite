// 个人信息
const PROFILE = {
  name: "KEV欧阳",
  avatar: "头像.png",
  socials: [
    { label: "GitHub",    href: "https://github.com/KEVqwe",                       color: "black"  },
    { label: "Instagram", href: "https://www.instagram.com/ouyangshengwen2/",      color: "red"    },
    { label: "YouTube",   href: "https://www.youtube.com/@ouyangshengwen",         color: "blue"   },
    { label: "Email",     href: "mailto:shengwenouyang@gmail.com",                 color: "yellow" },
  ],
};

// 所有作品数据。路径相对于站点根目录（中文文件夹/文件名浏览器会自动 URL 编码）
const PORTFOLIO = {
  games: {
    id: "games",
    title: "独立游戏",
    color: "blue",
    items: [
      {
        id: "AmongInsanities",
        title: "Among Insanities",
        tagline: "开放世界沙盒 / 夜战核心防御",
        cover: "独立游戏/游戏_作品集图片/AmongInsanities_1.png",
        images: [
          "独立游戏/游戏_作品集图片/AmongInsanities_1.png",
          "独立游戏/游戏_作品集图片/AmongInsanities_2.png",
          "独立游戏/游戏_作品集图片/AmongInsanities_3.png",
          "独立游戏/游戏_作品集图片/AmongInsanities_4.png",
          "独立游戏/游戏_作品集图片/AmongInsanities_5.png",
        ],
        videos: [
          { label: "宣传片", src: "独立游戏/游戏_宣传片/AmongInsanities Trailer.mp4" },
          { label: "实机演示", src: "独立游戏/游戏_实际演示/AmongInsanities GamePlay.mp4" },
        ],
        links: [],
        description: {
          role: "负责武器与战斗系统的程序开发，以及角色绑骨与动画制作——设计多种武器机制和敌人交互，让战斗手感流畅且耐玩。同时作为团队负责人之一，每周日晚 9 点主持例会，复盘进度、分配任务，在技术工作与团队管理之间寻找平衡。",
          objective: "一款自由度极高的开放世界沙盒。玩家的核心目标是在每一个夜晚守护住「核心」，抵御一波又一波的怪物袭击。资源管理与时间安排是生存的关键。",
          features: [
            { title: "探索采集", desc: "在白昼探索世界，收集制作与升级所需的全部资源。" },
            { title: "制作升级", desc: "用资源打造武器、防御塔和各类工具，是抵御黑夜的根本。" },
            { title: "战斗防御", desc: "夜幕降临，怪物来袭。击败它们会掉落更多资源。" },
            { title: "角色成长", desc: "积累的资源还可用来提升角色能力，让下一夜更易生存。" },
          ],
        },
      },
      {
        id: "DreamPlayground",
        title: "Dream Playground",
        tagline: "VR 超现实梦境 / 中式教育隐喻",
        cover: "独立游戏/游戏_作品集图片/DreamPlayground_1.png",
        images: [
          "独立游戏/游戏_作品集图片/DreamPlayground_1.png",
          "独立游戏/游戏_作品集图片/DreamPlayground_2.png",
          "独立游戏/游戏_作品集图片/DreamPlayground_3.png",
          "独立游戏/游戏_作品集图片/DreamPlayground_4.png",
          "独立游戏/游戏_作品集图片/DreamPlayground_5.png",
        ],
        videos: [
          { label: "宣传片", src: "独立游戏/游戏_宣传片/DreamPlayground Trailer.mp4" },
          { label: "实机演示", src: "独立游戏/游戏_实际演示/DreamPlayground GamePlay.mp4" },
        ],
        links: [
          { label: "在 itch.io 上游玩", href: "https://shengwenouyang.itch.io/dream-playground", color: "red" },
        ],
        description: {
          role: "一人完成全部开发——从概念到落地。设计并编写所有核心玩法：敌人 AI、玩家控制、沉浸式 VR 交互。用 Blender 建模所有怪物与场景资产，再通过 Mixamo 绑骨并匹配动画。",
          objective: "玩家进入一个超现实的 VR 梦境，直面象征中国传统教育压力的怪物——每一只都代表一种具体的压力：升学评价、父母期望……它们行为模式各异，并且会从四面八方出现，玩家必须时刻保持警惕。",
          features: [
            { title: "VR 沉浸交互", desc: "完整的 360° 战斗与移动体验，强调身体感与临场感。" },
            { title: "象征式敌人", desc: "每个怪物对应一种现实压力，外观与攻击方式都映射其隐喻。" },
            { title: "全向威胁", desc: "敌人可从任意方向涌出，迫使玩家时刻观察周围环境。" },
          ],
        },
      },
      {
        id: "LaughterLost",
        title: "Laughter Lost",
        tagline: "USC Game Jam / 黑色幽默叙事解谜",
        cover: "独立游戏/游戏_作品集图片/LaughterLost_1.png",
        images: [
          "独立游戏/游戏_作品集图片/LaughterLost_1.png",
          "独立游戏/游戏_作品集图片/LaughterLost_2.png",
          "独立游戏/游戏_作品集图片/LaughterLost_3.png",
          "独立游戏/游戏_作品集图片/LaughterLost_4.png",
          "独立游戏/游戏_作品集图片/LaughterLost_5.png",
        ],
        videos: [
          { label: "宣传片", src: "独立游戏/游戏_宣传片/LaughterLost Trailer.mp4" },
          { label: "实机演示", src: "独立游戏/游戏_实际演示/Laughterlost GamePlay.mkv" },
        ],
        links: [
          { label: "在 Steam 上查看", href: "https://store.steampowered.com/app/2858420/LaughterLost/", color: "blue" },
        ],
        description: {
          role: "项目在 USC Game Jam 期间，与 USC、UCLA 等院校学生合作完成。我主要负责整体关卡设计，以及第二、第三关的机制编程。围绕 Jam 主题「Make Me Laugh」，用黑色幽默把玩法和叙事串成一个独特而有力的体验。第二关让玩家翻转餐桌前阴沉老板的头颅，把皱眉强行变成夸张的笑容；第三关玩家拼合一路收集的零散纹理，最终组成主角女儿亲手献上的温情画像。",
          objective: "通过黑色幽默故事和谜题，让玩家在反差与反讽中前行。每一关都用意想不到的情境去触发笑声——有时荒诞，有时心酸。",
          features: [
            { title: "叙事谜题", desc: "解谜与剧情深度绑定，改变画面、触发事件都在推动故事。" },
            { title: "主题式幽默", desc: "每个谜题都带讽刺或反讽，是主角内心挣扎的外化。" },
            { title: "黑色喜剧贯穿", desc: "从「皱眉变笑」到「拼出全家福」，玩法与叙事齐声呼应主题。" },
          ],
        },
      },
      {
        id: "SwimTillTheBlue",
        title: "Swim Till The Blue",
        tagline: "像素海底世界 / 时间倒流解谜",
        cover: "独立游戏/游戏_作品集图片/SwimTillTheBlue_1.png",
        images: [
          "独立游戏/游戏_作品集图片/SwimTillTheBlue_1.png",
          "独立游戏/游戏_作品集图片/SwimTillTheBlue_2.png",
          "独立游戏/游戏_作品集图片/SwimTillTheBlue_3.png",
          "独立游戏/游戏_作品集图片/SwimTillTheBlue_4.png",
          "独立游戏/游戏_作品集图片/SwimTillTheBlue_5.png",
        ],
        videos: [
          { label: "宣传片", src: "独立游戏/游戏_宣传片/SwimTillTheBlue Trailer.mp4" },
          { label: "实机演示", src: "独立游戏/游戏_实际演示/SwimTillTheBlue GamePlay.mp4" },
        ],
        links: [
          { label: "在 itch.io 上游玩", href: "https://shengwenouyang.itch.io/swim-till-the-blue", color: "red" },
        ],
        description: {
          role: "一人独立完成全部开发，灵感来自余华的文学作品。所有 2D 美术皆由我用 Aseprite 手绘——像素风的喜乐蒂牧羊犬主角、海底环境、各种海洋生物。同时搭建了游戏的程序框架：泳动控制、时间倒流能力、解谜系统、调试与迭代，全部由我完成。",
          objective: "用主角狗的「时间倒流」能力，把被污染的海洋一点点恢复成它原本的模样。游戏没有强制规则，也没有时间限制——一切节奏由玩家自己掌握，鼓励自由探索、细心观察、慢慢解谜。",
          features: [
            { title: "拯救海龟", desc: "把海龟拖到狗背上，转动时针倒流时间，让它回到健康的过去。" },
            { title: "小丑鱼与海葵", desc: "救完小丑鱼后会出现星光特效，但还要找回它的共生伙伴海葵才算圆满。" },
            { title: "净化海洋", desc: "与散落海中的垃圾桶互动，借时间倒流把污水还原为清澈的海。" },
          ],
        },
      },
    ],
  },
  art: {
    id: "art",
    title: "美术作品",
    color: "red",
    items: [
      {
        id: "vi-keypose",
        title: "英雄联盟 / 皮城执法官",
        cover: "美术/角色/英雄联盟_皮城执法官1.png",
        images: [
          "美术/角色/英雄联盟_皮城执法官1.png",
          "美术/角色/英雄联盟_皮城执法官2.png",
          "美术/角色/英雄联盟_皮城执法官3.png",
        ],
        videos: [],
      },
      {
        id: "anime-3d2d",
        title: "奇蛋物语 / 大户爱",
        cover: "美术/角色/奇蛋物语_大户爱.mp4",
        coverType: "video",
        images: [],
        videos: [{ label: "演示", src: "美术/角色/奇蛋物语_大户爱.mp4" }],
      },
      {
        id: "snow-scene",
        title: "雪山场景",
        cover: "美术/场景/雪山.png",
        images: ["美术/场景/雪山.png"],
        videos: [],
      },
      {
        id: "cloth-sim",
        title: "汽车布料模拟",
        cover: "美术/模拟/汽车布料.mp4",
        coverType: "video",
        images: [],
        videos: [{ label: "演示", src: "美术/模拟/汽车布料.mp4" }],
      },
    ],
  },
  music: {
    id: "music",
    title: "音乐作品",
    color: "yellow",
    items: [
      {
        id: "butterfly",
        title: "Butterfly",
        cover: "音乐/Butterfly.mp4",
        coverType: "video",
        images: [],
        videos: [{ label: "MV", src: "音乐/Butterfly.mp4" }],
      },
      {
        id: "playing-god-riff",
        title: "Playing God Riff",
        cover: "音乐/Playing God Riff.mp4",
        coverType: "video",
        images: [],
        videos: [{ label: "MV", src: "音乐/Playing God Riff.mp4" }],
      },
      {
        id: "slap",
        title: "Slap",
        cover: "音乐/Slap.mp4",
        coverType: "video",
        images: [],
        videos: [{ label: "MV", src: "音乐/Slap.mp4" }],
      },
      {
        id: "the-good-youth",
        title: "The Good Youth",
        cover: "音乐/The Good Youth.mp4",
        coverType: "video",
        images: [],
        videos: [{ label: "MV", src: "音乐/The Good Youth.mp4" }],
      },
    ],
  },
  achievements: {
    id: "achievements",
    title: "游戏成就",
    color: "black",
    items: [
      {
        id: "lol-achievements",
        title: "英雄联盟",
        cover: "游戏成就/英雄联盟/美服单排宗师.jpg",
        images: [
          "游戏成就/英雄联盟/美服单排宗师.jpg",
          "游戏成就/英雄联盟/国服单排大师.png",
          "游戏成就/英雄联盟/美服单排303分.jpg",
        ],
        videos: [],
      },
      {
        id: "ow-achievements",
        title: "守望先锋",
        cover: "游戏成就/守望先锋/单排大师3500+.jpg",
        images: ["游戏成就/守望先锋/单排大师3500+.jpg"],
        videos: [],
      },
    ],
  },
};

// 通过 categoryId + itemId 找到作品
function findItem(categoryId, itemId) {
  const cat = PORTFOLIO[categoryId];
  if (!cat) return null;
  const item = cat.items.find((i) => i.id === itemId);
  return item ? { category: cat, item } : null;
}

// 编码路径（保留斜杠）
function encodePath(p) {
  return p.split("/").map(encodeURIComponent).join("/");
}
