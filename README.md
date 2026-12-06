[English](README.en.md) | 繁體中文

# CodeTeach — 程式語言互動教學平台

基於 **Tauri 2.0 + React + TypeScript** 的跨平台桌面教學應用程式，支援 Windows / macOS / Linux。

參考 W3Schools 設計，提供：左側教學說明 + 右側線上程式碼編輯器 + 即時執行輸出，以及中英文內容切換。

---

## 快速啟動

### Windows

直接雙擊 **`start.bat`** 即可自動啟動並開啟瀏覽器。

- 首次執行會自動安裝套件（需 1-2 分鐘）
- 瀏覽器網址：**http://localhost:1420**
- 按任意鍵可停止伺服器並關閉視窗

### macOS / Linux

```bash
chmod +x start.sh
./start.sh
```

或手動執行：

```bash
npm install   # 僅首次需要
npm run dev
```

再開啟瀏覽器前往 **http://localhost:1420**

---

## 支援語言（TIOBE 2026 Top 10）

所有語言皆**不需使用者安裝任何編譯器或執行環境**即可執行。

| # | 語言 | 執行方式 | 需要網路 | 內建課程 | 線上擴充 |
|---|------|---------|---------|---------|---------|
| 1 | Python | WebAssembly (Pyodide) | 首次載入 | 27 課 | ✅ |
| 2 | C | Wandbox 雲端 API | ✅ | 21 課 | ✅ |
| 3 | Java | Wandbox 雲端 API | ✅ | 26 課 | ✅ |
| 4 | C++ | Wandbox 雲端 API | ✅ | 26 課 | ✅ |
| 5 | C# | Wandbox 雲端 API | ✅ | 26 課 | ✅ |
| 6 | JavaScript | 瀏覽器原生執行 | ❌ 完全離線 | 25 課 | ✅ |
| 7 | Visual Basic | Wandbox（VB→C# 轉譯）| ✅ | 18 課 | ✅ |
| 8 | R | WebAssembly (WebR) | 首次載入 | 15 課 | ✅ |
| 9 | SQL | Wandbox (SQLite) | ✅ | 19 課 | ✅ |
| 10 | Delphi | Wandbox (Free Pascal) | ✅ | 18 課 | ✅ |

> **線上擴充**：程式啟動時若偵測到網路，會自動從 GitHub 拉取 `content-updates.json`，新增進階課程、演算法實作、教科書經典範例等內容，快取 24 小時。

---

## 課程內容結構

### 內建靜態課程（離線可用）

| 章節 | 說明 | 適用語言 |
|------|------|---------|
| 入門介紹 | Hello World、語法、變數與資料型別 | 全部 |
| 運算子 | 算術、比較、邏輯運算 | 全部 |
| 流程控制 | if/else、switch、條件判斷 | 全部 |
| 迴圈 | for、while、break/continue | 全部 |
| 函式 | 定義、參數、回傳值、遞迴 | 全部 |
| 陣列/集合 | 陣列、清單、字典（依語言） | 全部 |
| 物件導向 | 類別、建構子、繼承、封裝 | 全部 |
| **LeetCode 經典題** | Two Sum、Valid Parentheses、Max Subarray、Climbing Stairs | 除 R、SQL |
| **經典演算法** | 河內塔（遞迴）、老鼠走迷宮（回溯）、八皇后問題（回溯）| 全部 |
| **設計模式** | 工廠模式、單例模式、觀察者模式 | Python / JS / Java / C++ / C# |
| **SQL 演算法題** | 找重複資料、第 N 高薪、視窗排名、累計加總、樞紐分析、遞迴 CTE、連續區間 | SQL |
| **實用案例** | 5 個貼近日常的完整專題（BMI 計算、購物車、成績統計、密碼產生器等） | 全部 |

### 線上擴充課程（有網路自動載入）

| 章節類型 | 內容 |
|---------|------|
| 例外處理 | try/catch、自訂例外、context manager |
| 進階特性 | 生成器、裝飾器、推導式、Lambda |
| 資料結構 | 鏈結串列、堆疊、佇列、HashMap |
| 演算法實作 | 快速排序、合併排序、二分搜尋、BFS/DFS |
| 動態規劃 | 背包問題、LCS、硬幣找零、LIS |
| 統計與模擬（R） | apply 函式族、蒙地卡羅模擬 |
| 面試題型（JS/C#）| Two Pointers、Sliding Window、前綴和 |

---

## 動態課程更新說明

程式啟動流程：

```
啟動程式
    ↓
有網路？
    ├── 否 → 使用內建靜態課程（完整可用）
    └── 是 → 快取是否在 24 小時內？
                ├── 是 → 直接使用快取
                └── 否 → 從 GitHub 拉取 content-updates.json
                          → 合併進靜態課程 → 快取 24 小時
```

**新增課程內容**：直接編輯專案根目錄的 `content-updates.json`，commit 後 push 到 GitHub，使用者下次啟動就會自動更新。

---

## 開發環境需求

- **Node.js** 18+（必要）
- **Rust** + Cargo — 僅打包成桌面 .exe 時需要（[安裝 rustup](https://rustup.rs)）
- Windows：打包時需 **Microsoft C++ Build Tools**
- macOS：打包時需 Xcode Command Line Tools（`xcode-select --install`）

---

## 開發指令

```bash
# 安裝依賴
npm install

# 啟動開發伺服器（瀏覽器模式，不需 Rust）
npm run dev

# 執行所有單元測試（7 個測試檔，共 170 個測試）
npx vitest run

# 執行單一測試檔
npx vitest run src/test/transpiler.test.ts

# 測試監聽模式（開發時使用）
npm run test:watch

# 桌面應用開發模式（需 Rust）
npm run tauri dev

# 打包桌面應用（需 Rust）
npm run tauri build
```

### 測試覆蓋範圍

| 測試檔 | 涵蓋功能 | 測試數 |
|--------|---------|--------|
| `runner.test.ts` | JavaScript 執行引擎（console.log/error、語法/執行期錯誤）、SQL mock、C/Java/C++/C#/VB/Delphi mock | 21 |
| `transpiler.test.ts` | `preprocessJava`、`preprocessSQL`、`mapType`、`transpileParams`、`transpileExpr`、`transpileVBtoCS` 整合 | 50 |
| `content.test.ts` | 10 種語言所有課程結構（章節、課程、中英文標題/內容、defaultCode） | 51 |
| `i18n.test.ts` | localStorage 語系切換、zh-TW.json / en.json 結構驗證 | 7 |
| `contentUpdater.test.ts` | `mergeChapters`、`getDynamicChapters` 快取邏輯、`fetchContentUpdates` 離線/更新行為 | 15 |
| `settings.test.ts` | 預設值、顏色格式、localStorage 存取、輸出視窗高度夾鉗 | 17 |
| `security.test.ts` | 外部內容驗證、資源上限、Worker 逾時、效能回歸（ReDoS / 合併複雜度） | 9 |

---

## 專案結構

```
code-teaching/
├── start.bat              Windows 一鍵啟動
├── start.sh               macOS / Linux 一鍵啟動
├── content-updates.json   線上擴充課程（push 到 GitHub 即自動更新）
├── src/
│   ├── engines/           執行引擎
│   │   ├── types.ts       語言 ID 與回傳型別定義
│   │   ├── runner.ts      主分派器（JS/Pyodide/WebR/Wandbox）
│   │   ├── workerHost.ts  Worker 排隊、逾時終止
│   │   ├── *.worker.ts    JS / Python 隔離執行
│   │   ├── limits.ts      程式碼長度、輸出、逾時上限
│   │   └── pistonRunner.ts  Wandbox API（含 VB→C# 轉譯器、SQL 前處理）
│   ├── services/
│   │   ├── contentUpdater.ts  動態課程更新（GitHub fetch + localStorage 快取）
│   │   └── contentSchema.ts   外部內容結構驗證
│   ├── hooks/             useChapters、useCodeRunner
│   ├── content/           內建靜態課程（TypeScript，含中英文）
│   │   ├── python/、javascript/、c/、cpp/、java/
│   │   ├── csharp/、visualbasic/、r/、sql/、delphi/
│   │   └── index.ts       loadChapters(lang)，按語言延遲載入並合併動態內容
│   ├── contexts/
│   │   └── SettingsContext.tsx  全域設定（字體大小、文字顏色，localStorage 持久化）
│   ├── components/
│   │   ├── Navbar         頂部導覽（語言切換 + 設定按鈕）
│   │   ├── Sidebar        章節/課程導覽列
│   │   ├── LessonContent  Markdown 教學說明
│   │   ├── CodeEditor     Monaco Editor 封裝（字體大小從設定讀取）
│   │   ├── OutputPanel    執行結果顯示（字體大小與顏色從設定讀取）
│   │   ├── SettingsModal  設定面板（字體大小滑桿 + 顏色選擇）
│   │   └── ExercisePanel  練習題（提示與答案）
│   ├── pages/
│   │   ├── Home           語言選單首頁
│   │   ├── LessonPage     教學主頁面（輸出視窗可拖曳調整高度）
│   │   └── Playground     自由練習沙箱
│   └── test/
│       ├── runner.test.ts          執行引擎（JS 邊界案例、SQL、雲端語言 mock）
│       ├── transpiler.test.ts      VB→C# 轉譯器全方位單元測試
│       ├── content.test.ts         所有語言課程結構完整性
│       ├── i18n.test.ts            語系切換與 locale JSON 驗證
│       ├── contentUpdater.test.ts  mergeChapters、快取、fetchContentUpdates
│       └── settings.test.ts        設定預設值、localStorage 持久化
```

---

## 安全性與執行限制

- JavaScript / Python 在 Web Worker 中執行，無法存取 DOM、localStorage 與 Tauri IPC
- 逾時：JavaScript 5 秒、Python 10 秒、R 15 秒、雲端編譯 30 秒；程式碼上限 64K 字元、輸出上限 100K 字元
- 正式版套用 Content-Security-Policy（設定於 `csp.json`，`src-tauri/tauri.conf.json` 需同步）
- C / C++ / Java / C# / VB / Delphi / SQL 的程式碼會送到第三方服務 Wandbox 執行，請勿貼入機密資料

---

## 使用者設定

點擊右上角 **⚙** 按鈕開啟設定面板：

| 設定項目 | 說明 |
|---------|------|
| 編輯器字體大小 | 10–24px，拖曳滑桿調整 Monaco Editor 字體 |
| 輸出字體大小 | 10–24px，拖曳滑桿調整輸出視窗字體 |
| 輸出文字顏色 | 綠 / 白 / 青 / 黃 四色可選 |
| 錯誤文字顏色 | 紅 / 橙 / 粉紅 三色可選 |

設定自動儲存於 `localStorage`，重啟後保留。

**調整輸出視窗高度**：拖曳編輯器與輸出視窗之間的分隔線，可在 80–600px 之間自由調整。

---

## 路由結構

| 路徑 | 頁面 |
|------|------|
| `/` | 首頁（語言選單） |
| `/learn/:lang` | 自動跳轉至第一節課 |
| `/learn/:lang/:chapterId/:lessonId` | 教學頁面 |
| `/playground` | 自由練習 |
