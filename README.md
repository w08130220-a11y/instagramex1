# Instagram Clone (Web)

以 Next.js 16 + React 19 + Tailwind CSS v4 復刻的 Instagram Web 版，純前端示範專案（教學用途）。資料為本地 mock 資料，互動狀態（按讚、珍藏、追蹤、留言、發文、私訊）透過 Zustand 持久化到 localStorage。

## 啟動方式

```bash
cd instagram-clone
pnpm install
pnpm dev        # http://localhost:3010
```

其他指令：

```bash
pnpm build      # production build
pnpm start      # 啟動 production server
pnpm typecheck  # tsc --noEmit
```

## 功能

| 頁面 | 路由 | 功能 |
| --- | --- | --- |
| 動態消息 | `/` | 限時動態列、貼文卡片（多圖輪播、雙擊按讚動畫、留言、珍藏）、右側推薦追蹤 |
| 限時動態 | （首頁開啟） | 全螢幕檢視器、進度條自動播放、鍵盤/點擊導覽、已讀灰框 |
| 探索 | `/explore` | 3 欄網格、hover 顯示讚數、關鍵字搜尋、點擊開啟貼文詳情 |
| Reels | `/reels` | 垂直滑動短影音、進入畫面自動播放、靜音切換、按讚 |
| 訊息 | `/messages` | 對話列表 + 聊天視窗，可傳送訊息（本地保存） |
| 個人檔案 | `/<username>` | 統計數據、追蹤按鈕、貼文網格、已儲存分頁（本人） |
| 搜尋 | 側欄面板 | 帳號即時搜尋 |
| 通知 | 側欄面板 | 按讚 / 追蹤 / 留言通知 |
| 建立貼文 | 側欄「建立」 | 上傳圖片或使用隨機示範圖、撰寫說明、發佈到動態與個人檔案 |

## 技術說明

- **無後端**：所有資料來自 `lib/data.ts` 的 mock 資料；圖片用 picsum.photos / pravatar.cc，影片用 Google 範例影片庫。
- **狀態**：`lib/store.ts`（Zustand + persist），`skipHydration` 配合 `StoreHydration` 元件避免 SSR hydration 不一致。
- **版面**：桌面為左側固定導覽列（窄版 72px / 寬版 245px），行動版為底部導覽列 + 頂部標題列，斷點 `md`。
