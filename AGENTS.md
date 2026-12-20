# image-pigeon 專案指引

本儲存庫根目錄是唯一工作區入口。`pywebview-base` 僅曾作為參考，不是本專案依賴或修改目標。

## 工作線計畫制 1.1.0

1. 從任何子目錄接手，都先回到根目錄讀取本檔。
2. 讀取共用規格 `/Users/cksai/Desktop/Coding/hermes/docs/governance/workstream-planning/1.1.0.md` 及其引用的 `1.0.0.md`。採用 `queue`，無專案例外。
3. 讀取根目錄 `WORKS.md`，確認 `workplan_version: "1.1.0"`。這是唯一排程入口；只讀相關工作線指向的 `workplans/open/` 主計畫或插單。排程不代表執行核准。
4. 按需查閱 `docs/adr/` 的已接受決策、`docs/architecture/` 的架構及 `docs/deployment/` 的部署說明。

規格或入口缺失、版本不符或引用失效時，只盤點並向使用者確認。`STATE.md`、`docs/governance.md`、`docs/plans/`、`docs/result/` 僅供歷史查核，不再更新或作為備援排程。不得從 `.planning/` 或 Git 歷史直接執行。

## 工作語言

- 對話、文件、計畫、驗證結果與提交訊息預設使用台灣繁體中文。
- 技術術語首次出現時附英文原文，後續優先使用中文。程式碼、指令、路徑、識別字、套件及產品名稱保留原文。

## 操作與安全

- 修改前先讀相關原始碼、宣告檔、定義與使用處，不猜測識別字、介面或依賴。
- 記錄並保護工作樹既有變更，只改核准範圍。不得重設、清理、暫存或覆寫使用者變更。
- 啟動執行環境、使用外部服務、操作資料庫或正式環境、部署、Git 提交、推送、改寫歷史及其他副作用，均須各自取得明確核准。一般原始碼修改授權不涵蓋這些操作。
- 不得讀取、列印或提交機密；除非使用者明確要求，避開 `.env` 與憑證檔。

## 前端共用元件與程式碼規範

- 新增或修改 JSX 時使用兩格縮排，父子及同層元素分行，多行回傳加括號。四項屬性起換行；跨行時每項屬性及結尾各占一行。
- 優先沿用 `@pigeon/daisyui` 共用元件及 Tailwind CSS，保留必要的專用樣式。共用能力不足時先說明最小擴充方案及影響，另請核准；不順手替換既有元件或修改其他專案。
- 新表單優先使用 React Hook Form；手機資訊優先用清單或卡片。標題下不加重複說明，僅保留必要提示。
- `pnpm check:frontend` 檢查相對 `HEAD` 的變更及未追蹤檔；`pnpm check:frontend:all` 供全量盤點。`pnpm fix:frontend` 會寫檔，先確認變更範圍，禁止批修歷史檔。`pnpm test:frontend:rules` 驗證檢查規則，不取代 `pnpm test:frontend` 產品測試。

## 修改與驗證

- 前端套件與指令優先使用 `pnpm`。預設驗證為 `pnpm run lint`、`pnpm run build`，依變更增加前端測試或聚焦檢查。
- 純文件變更至少檢查檔首資料、路徑與連結、過期指引、已追蹤與未追蹤檔案、`git diff --check` 及暫存區是否維持原狀。
- 驗證只涵蓋實際執行範圍，分開記錄原始碼審查、文件檢查、使用者回報與代理實測。
- 正式計畫的進度、驗收證據與缺口只寫在同一份計畫，結案將原檔移至 `workplans/closed/`。排程變動才更新 `WORKS.md`。變更後從根目錄執行：

```sh
viewer=/Users/cksai/Desktop/Coding/hermes/tools/workplan-viewer
"$viewer/.venv/bin/python" "$viewer/server.py" --project "$PWD" --check
```
