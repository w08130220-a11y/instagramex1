export interface User {
  username: string
  name: string
  avatar: string
  bio: string
  verified?: boolean
  followers: number
  following: number
}

export interface Comment {
  id: string
  username: string
  text: string
  timeAgo: string
  likes: number
}

export interface Post {
  id: string
  username: string
  images: string[]
  caption: string
  likes: number
  comments: Comment[]
  timeAgo: string
  location?: string
}

export interface Story {
  id: string
  username: string
  image: string
  timeAgo: string
}

export interface Reel {
  id: string
  username: string
  video: string
  caption: string
  likes: number
  comments: number
  audio: string
}

export interface Message {
  id: string
  fromMe: boolean
  text: string
  time: string
}

export interface Conversation {
  id: string
  username: string
  messages: Message[]
}

export interface Notification {
  id: string
  type: "like" | "follow" | "comment" | "mention"
  username: string
  text: string
  timeAgo: string
  postImage?: string
}

const img = (seed: string, w = 1080, h = 1080) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`
const avatar = (n: number) => `https://i.pravatar.cc/150?img=${n}`

export const CURRENT_USER: User = {
  username: "wei.2026",
  name: "小薇",
  avatar: avatar(47),
  bio: "台北 ☕️ 咖啡與攝影\n記錄日常的美好 ✨",
  followers: 1342,
  following: 521,
}

export const USERS: User[] = [
  CURRENT_USER,
  {
    username: "yuki.chen",
    name: "陳郁琪 Yuki",
    avatar: avatar(5),
    bio: "美髮設計師 💇‍♀️ 預約請私訊",
    verified: true,
    followers: 48200,
    following: 312,
  },
  {
    username: "taipei.walker",
    name: "台北漫遊",
    avatar: avatar(12),
    bio: "走遍台北每個角落 🚶 美食 / 景點 / 巷弄故事",
    verified: true,
    followers: 152000,
    following: 89,
  },
  {
    username: "kaohsiung_foodie",
    name: "高雄吃貨日記",
    avatar: avatar(33),
    bio: "高雄在地美食探店 🍜 合作請來信",
    followers: 89400,
    following: 456,
  },
  {
    username: "mountain.hiker",
    name: "山林日誌",
    avatar: avatar(60),
    bio: "百岳進行中 ⛰ 32/100",
    followers: 23100,
    following: 198,
  },
  {
    username: "coffee.daily",
    name: "每日咖啡",
    avatar: avatar(15),
    bio: "自家烘焙 ☕️ 台中審計新村旁",
    followers: 12800,
    following: 240,
  },
  {
    username: "design.lab.tw",
    name: "設計實驗室",
    avatar: avatar(8),
    bio: "平面設計 / 品牌識別 / 字體研究",
    verified: true,
    followers: 67300,
    following: 134,
  },
  {
    username: "cat.brothers",
    name: "貓兄弟",
    avatar: avatar(25),
    bio: "橘貓阿肥 & 黑貓小墨的日常 🐱🐱",
    followers: 210000,
    following: 12,
  },
  {
    username: "surf.kenting",
    name: "墾丁衝浪手",
    avatar: avatar(53),
    bio: "南灣浪況播報 🏄 衝浪教學",
    followers: 15600,
    following: 301,
  },
  {
    username: "bakery.morning",
    name: "晨光烘焙",
    avatar: avatar(20),
    bio: "每天清晨五點出爐 🥐 全麥酸種專門",
    followers: 9800,
    following: 87,
  },
]

export function getUser(username: string): User | undefined {
  return USERS.find((u) => u.username === username)
}

export const STORIES: Story[] = [
  { id: "s1", username: "yuki.chen", image: img("story1", 1080, 1920), timeAgo: "2 小時前" },
  { id: "s2", username: "taipei.walker", image: img("story2", 1080, 1920), timeAgo: "3 小時前" },
  { id: "s3", username: "cat.brothers", image: img("story3", 1080, 1920), timeAgo: "5 小時前" },
  { id: "s4", username: "coffee.daily", image: img("story4", 1080, 1920), timeAgo: "6 小時前" },
  { id: "s5", username: "mountain.hiker", image: img("story5", 1080, 1920), timeAgo: "8 小時前" },
  { id: "s6", username: "kaohsiung_foodie", image: img("story6", 1080, 1920), timeAgo: "10 小時前" },
  { id: "s7", username: "design.lab.tw", image: img("story7", 1080, 1920), timeAgo: "12 小時前" },
  { id: "s8", username: "surf.kenting", image: img("story8", 1080, 1920), timeAgo: "15 小時前" },
  { id: "s9", username: "bakery.morning", image: img("story9", 1080, 1920), timeAgo: "18 小時前" },
]

export const POSTS: Post[] = [
  {
    id: "p1",
    username: "taipei.walker",
    images: [img("post1"), img("post1b"), img("post1c")],
    caption:
      "大稻埕的黃昏，迪化街的老屋在夕陽下特別有味道。週末來走走吧！#大稻埕 #台北景點 #迪化街",
    likes: 4521,
    timeAgo: "3 小時前",
    location: "大稻埕碼頭",
    comments: [
      { id: "c1", username: "coffee.daily", text: "光線也太美了吧 😍", timeAgo: "2 小時前", likes: 12 },
      { id: "c2", username: "yuki.chen", text: "上週才去過，超推附近的茶行！", timeAgo: "1 小時前", likes: 8 },
    ],
  },
  {
    id: "p2",
    username: "cat.brothers",
    images: [img("post2")],
    caption: "阿肥又把小墨的飯吃掉了，現在裝無辜 🙄 #橘貓 #貓咪日常",
    likes: 18934,
    timeAgo: "5 小時前",
    comments: [
      { id: "c3", username: "wei.2026", text: "阿肥的表情笑死 🤣", timeAgo: "4 小時前", likes: 45 },
      { id: "c4", username: "mountain.hiker", text: "橘貓不愧是橘貓", timeAgo: "3 小時前", likes: 23 },
      { id: "c5", username: "bakery.morning", text: "我家的也是這樣 😂", timeAgo: "2 小時前", likes: 11 },
    ],
  },
  {
    id: "p3",
    username: "coffee.daily",
    images: [img("post3"), img("post3b")],
    caption:
      "本週新豆：衣索比亞 耶加雪菲 日曬 G1，杯測有明顯的莓果與花香調。手沖建議 92°C，1:15。",
    likes: 892,
    timeAgo: "7 小時前",
    location: "台中市西區",
    comments: [
      { id: "c6", username: "design.lab.tw", text: "包裝設計很好看 👍", timeAgo: "6 小時前", likes: 5 },
    ],
  },
  {
    id: "p4",
    username: "mountain.hiker",
    images: [img("post4")],
    caption:
      "奇萊南峰 day 2，凌晨四點出發看日出。雲海翻騰的瞬間，所有的累都值得了。⛰ #百岳 #奇萊南華 #登山",
    likes: 6743,
    timeAgo: "9 小時前",
    location: "奇萊南峰",
    comments: [
      { id: "c7", username: "surf.kenting", text: "太壯觀了！", timeAgo: "8 小時前", likes: 9 },
      { id: "c8", username: "taipei.walker", text: "請問這季節上去冷嗎？", timeAgo: "7 小時前", likes: 2 },
    ],
  },
  {
    id: "p5",
    username: "yuki.chen",
    images: [img("post5")],
    caption: "客人指定的奶茶色，搭配層次剪裁 ✂️ 喜歡這個顏色的快來預約！#台北美髮 #奶茶色",
    likes: 2310,
    timeAgo: "12 小時前",
    location: "台北市大安區",
    comments: [
      { id: "c9", username: "wei.2026", text: "好美！下次想試這個顏色", timeAgo: "11 小時前", likes: 6 },
    ],
  },
  {
    id: "p6",
    username: "kaohsiung_foodie",
    images: [img("post6"), img("post6b"), img("post6c")],
    caption:
      "鹽埕區開了 60 年的老店，鴨肉飯一碗 50 元，肉給超多！配湯免費續。詳細地址在留言 👇 #高雄美食 #鹽埕美食",
    likes: 9871,
    timeAgo: "1 天前",
    location: "高雄市鹽埕區",
    comments: [
      { id: "c10", username: "kaohsiung_foodie", text: "📍 高雄市鹽埕區大勇路（捷運鹽埕埔站 2 號出口步行 3 分鐘）", timeAgo: "1 天前", likes: 89 },
      { id: "c11", username: "coffee.daily", text: "下次南下必吃！", timeAgo: "20 小時前", likes: 4 },
    ],
  },
  {
    id: "p7",
    username: "design.lab.tw",
    images: [img("post7")],
    caption: "為一間獨立書店做的品牌識別提案。主視覺以「書頁的摺角」為概念。你們喜歡 A 案還是 B 案？",
    likes: 3456,
    timeAgo: "1 天前",
    comments: [
      { id: "c12", username: "yuki.chen", text: "A 案！簡潔有力", timeAgo: "1 天前", likes: 15 },
      { id: "c13", username: "taipei.walker", text: "B 的配色比較耐看", timeAgo: "22 小時前", likes: 7 },
    ],
  },
  {
    id: "p8",
    username: "surf.kenting",
    images: [img("post8")],
    caption: "今日南灣：浪高 3-4 呎，離岸風，水溫 26°C。早上人不多，快來！🏄 #墾丁 #衝浪",
    likes: 1203,
    timeAgo: "1 天前",
    location: "墾丁南灣",
    comments: [],
  },
  {
    id: "p9",
    username: "bakery.morning",
    images: [img("post9"), img("post9b")],
    caption: "週末限定：肉桂捲回來了 🥐 加了自製焦糖核桃，每日限量 30 顆，售完為止。",
    likes: 756,
    timeAgo: "2 天前",
    comments: [
      { id: "c14", username: "wei.2026", text: "上次去已經賣完了 QQ 這次幾點開門？", timeAgo: "2 天前", likes: 3 },
      { id: "c15", username: "bakery.morning", text: "@wei.2026 早上七點開門，週末建議九點前來唷", timeAgo: "2 天前", likes: 5 },
    ],
  },
  {
    id: "p10",
    username: "taipei.walker",
    images: [img("post10")],
    caption: "象山夜景，101 點燈的瞬間。爬了 20 分鐘的樓梯值得了 🌃 #象山 #台北101 #夜景",
    likes: 8912,
    timeAgo: "2 天前",
    location: "象山親山步道",
    comments: [
      { id: "c16", username: "mountain.hiker", text: "新手友善的好路線", timeAgo: "2 天前", likes: 10 },
    ],
  },
  {
    id: "p11",
    username: "cat.brothers",
    images: [img("post11")],
    caption: "小墨：今天也是看不起人類的一天 🐈‍⬛",
    likes: 15670,
    timeAgo: "3 天前",
    comments: [
      { id: "c17", username: "coffee.daily", text: "這眼神 哈哈哈", timeAgo: "3 天前", likes: 31 },
    ],
  },
  {
    id: "p12",
    username: "wei.2026",
    images: [img("post12")],
    caption: "午後的光，剛好落在桌上的那杯手沖 ☕️",
    likes: 231,
    timeAgo: "4 天前",
    location: "台北市中山區",
    comments: [
      { id: "c18", username: "coffee.daily", text: "構圖很棒！", timeAgo: "4 天前", likes: 2 },
    ],
  },
]

export const EXPLORE_POSTS: Post[] = [
  ...POSTS.filter((p) => p.username !== CURRENT_USER.username),
  ...[...Array(15)].map((_, i) => ({
    id: `e${i + 1}`,
    username: USERS[(i % (USERS.length - 1)) + 1].username,
    images: [img(`explore${i + 1}`)],
    caption: [
      "今天的天空很藍 ☁️",
      "新菜單試做中 🍳",
      "工作室一角",
      "晨跑路上的風景 🏃",
      "週末的小旅行",
      "夜市散步 🌙",
      "海邊的風很舒服",
      "新入手的底片機 📷",
      "巷口的老麵店",
      "雨後的街道",
      "陽台上的小花園 🌿",
      "深夜的書桌",
      "騎車環島 day 3 🚴",
      "老屋改建進行中",
      "今日穿搭 🧥",
    ][i],
    likes: Math.floor(((i * 7919) % 9000) + 500),
    timeAgo: `${(i % 6) + 1} 天前`,
    comments: [],
  })),
]

export function getPost(id: string): Post | undefined {
  return [...POSTS, ...EXPLORE_POSTS].find((p) => p.id === id)
}

const video = (name: string) =>
  `https://storage.googleapis.com/gtv-videos-bucket/sample/${name}.mp4`

export const REELS: Reel[] = [
  {
    id: "r1",
    username: "cat.brothers",
    video: video("ForBiggerFun"),
    caption: "阿肥的奔跑時刻 🐱💨 #貓咪 #reels",
    likes: 45200,
    comments: 892,
    audio: "原創音訊 - 貓兄弟",
  },
  {
    id: "r2",
    username: "surf.kenting",
    video: video("ForBiggerEscapes"),
    caption: "清晨第一道浪 🌊 #衝浪 #墾丁",
    likes: 12800,
    comments: 234,
    audio: "Summer Vibes - Beach Mix",
  },
  {
    id: "r3",
    username: "kaohsiung_foodie",
    video: video("ForBiggerBlazes"),
    caption: "鐵板燒師傅的火焰秀 🔥 #高雄美食",
    likes: 28900,
    comments: 567,
    audio: "原創音訊 - 高雄吃貨日記",
  },
  {
    id: "r4",
    username: "mountain.hiker",
    video: video("ForBiggerJoyrides"),
    caption: "山路 vlog：合歡山公路 ⛰ #登山 #公路旅行",
    likes: 9400,
    comments: 156,
    audio: "On The Road - Acoustic",
  },
  {
    id: "r5",
    username: "design.lab.tw",
    video: video("ForBiggerMeltdowns"),
    caption: "工作室的一天，趕稿中 💻 #設計師日常",
    likes: 6700,
    comments: 98,
    audio: "Lo-fi Work Beats",
  },
]

export const CONVERSATIONS: Conversation[] = [
  {
    id: "dm1",
    username: "yuki.chen",
    messages: [
      { id: "m1", fromMe: true, text: "Yuki 你好！想預約週六下午染髮", time: "週一 14:02" },
      { id: "m2", fromMe: false, text: "哈囉！週六下午兩點可以嗎？", time: "週一 14:15" },
      { id: "m3", fromMe: true, text: "可以！想染你上次貼的那個奶茶色", time: "週一 14:16" },
      { id: "m4", fromMe: false, text: "沒問題～那幫你預約週六 14:00，記得提早 10 分鐘到唷 😊", time: "週一 14:20" },
    ],
  },
  {
    id: "dm2",
    username: "coffee.daily",
    messages: [
      { id: "m5", fromMe: false, text: "謝謝你今天來店裡！照片拍得真好", time: "昨天 18:30" },
      { id: "m6", fromMe: true, text: "你們的耶加真的很好喝！下次再去 ☕️", time: "昨天 19:02" },
      { id: "m7", fromMe: false, text: "下週有新豆進來，到時候請你試喝 😄", time: "昨天 19:10" },
    ],
  },
  {
    id: "dm3",
    username: "taipei.walker",
    messages: [
      { id: "m8", fromMe: false, text: "嗨！你在象山拍的那張可以授權我們轉發嗎？會標註你的帳號", time: "週二 10:21" },
      { id: "m9", fromMe: true, text: "當然可以，謝謝你們喜歡！", time: "週二 11:00" },
    ],
  },
  {
    id: "dm4",
    username: "mountain.hiker",
    messages: [
      { id: "m10", fromMe: true, text: "請問十月的奇萊南華團還有名額嗎？", time: "上週" },
      { id: "m11", fromMe: false, text: "還有 2 個名額！詳細行程傳給你", time: "上週" },
    ],
  },
]

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "like", username: "yuki.chen", text: "說你的貼文讚。", timeAgo: "2 小時前", postImage: img("post12") },
  { id: "n2", type: "follow", username: "cat.brothers", text: "開始追蹤你。", timeAgo: "5 小時前" },
  { id: "n3", type: "comment", username: "coffee.daily", text: "在你的貼文留言：「構圖很棒！」", timeAgo: "4 天前", postImage: img("post12") },
  { id: "n4", type: "like", username: "taipei.walker", text: "和其他 12 人說你的貼文讚。", timeAgo: "4 天前", postImage: img("post12") },
  { id: "n5", type: "follow", username: "bakery.morning", text: "開始追蹤你。", timeAgo: "5 天前" },
  { id: "n6", type: "mention", username: "bakery.morning", text: "在留言中提到你：「@wei.2026 早上七點開門…」", timeAgo: "2 天前", postImage: img("post9") },
  { id: "n7", type: "like", username: "design.lab.tw", text: "說你的留言讚。", timeAgo: "1 週前" },
  { id: "n8", type: "follow", username: "surf.kenting", text: "開始追蹤你。", timeAgo: "1 週前" },
]

export const SUGGESTED_USERS = USERS.filter(
  (u) => u.username !== CURRENT_USER.username
).slice(0, 5)
