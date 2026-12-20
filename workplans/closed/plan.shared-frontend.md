---
id: plan.shared-frontend
type: plan
title: 貼圖小鴿手導入鴿手共用前端元件與程式碼規範
scope:
  affected_projects: [image-pigeon]
  affected_areas: [前端套件, 程式碼檢查, 共用元件, 網站與單檔建置]
x-hermes-progress:
  phase: completed
  checks:
    - criterion: AC-1A
      automated: {state: passed, evidence: E1}
    - criterion: AC-1B
      automated: {state: passed, evidence: E2}
    - criterion: AC-2
      automated: {state: passed, evidence: E3}
      manual: {state: passed, evidence: E4}
    - criterion: AC-3
      automated: {state: passed, evidence: E6}
    - criterion: AC-4
      manual: {state: passed, evidence: E8}
      automated: {state: passed, evidence: E9}
  last_change: 已依使用者確認的取捨套用 16 處控制項，網站及離線實測完成，未新增測試失敗
---

# 貼圖小鴿手導入鴿手共用前端元件與程式碼規範

沿用鴿手維護的版本化套件，本站可獨立安裝、建置及發布。保留主題、既有操作、純前端與單檔離線能力；不引入會員認證、後端或新增網路請求，不改其他專案、共用庫或同步工具。

## 第一階段：先接入工具，不換畫面

- AC-1A：核對封裝來源、相依版本、鎖定檔、指令衝突、樣式掃描及兩種建置限制，記下唯讀檢查基準與最小實作範圍。
- AC-1B：核准後以 `file:vendor/*.tgz` 接入 `@pigeon/daisyui`、`@pigeon/frontend-check`。保留 `lint` 與 `test:frontend` 原職責，另接規則測試、`check:frontend`、`check:frontend:all`、`fix:frontend`。增量含未追蹤檔；以隔離正反例證明規則與修正邊界，禁止直接批修歷史檔。無兄弟庫時可固定鎖定檔安裝、匯入套件；比較前後產品測試、網站與離線單檔建置及驗證，不新增失敗、外部依賴或畫面變化。
- 專案指引採 JSX 兩格縮排，父子、同層分行，多行回傳加括號；四項屬性起換行，跨行時每項與結尾獨立一行。優先沿用共用元件、Tailwind CSS 與必要專用樣式；新表單優先 React Hook Form，手機資訊優先清單或卡片，不添多餘說明。共用能力不足先提最小擴充與影響，另請核准。

## 後續階段與驗收

2. AC-2：經 `@/component` 分批轉匯相容元件，先排版、提示與欄位，再驗按鈕停用、彈窗焦點及下拉選單。核對型別、實際輸出、兩種建置與使用者操作驗收。保留 `SlideInBlock`、圖片編輯、拖曳多選、專案格式、列印及輸出專用邏輯，不強換浮動按鈕。
3. AC-3：分開整理全站 JSX 及元件診斷，全量複查，必要例外逐項說明；比較轉譯結果與功能測試，不以放寬斷言消除失敗。
4. AC-4：按實際需求評估 `@pigeon/utils` 的通知、網址工具及其他表單控制項，逐項確認採用或保留，不預設安裝。

## 授權

2026-12-20 使用者指定日常維護主位；本輪只寫本檔及根層 `WORKS.md`，完成 AC-1A 後等待核准。前段驗收後才細化後段。安裝、產品修改、執行環境、跨庫異動、部署及 Git 寫入不由立案授權。

### E1：第一階段唯讀盤點（2026-12-20）

- 基準 `142ed2bea0c4f2d65f8c898f61e498dfa8e1418a`，既有變更僅治理文件。來源 `../pigeon-hand-projects/pigeon-hand/vendor/` 僅供取件，不寫進本站依賴路徑。`pigeon-daisyui-2.18.0.tgz` 內 168 份程式與宣告、`pigeon-frontend-check-1.0.0.tgz` 內 3 份程式，逐位元組符合共用庫目前產物；下列為兩檔依序的 SHA-256 校驗值，取件前重核。

```text
adb3d86b6d927027f5b8b2061857e8f9d66bc2dd4fea3255030924c1f057835d
5f5151a23d7fda90e539011535c322551812cc0c01e3ca12490460e4784def65
```

- React 19.2.8、daisyUI 5.7.14、Tailwind CSS 4.3.3、ESLint 9.39.5 可沿用。`typescript-eslint` 鎖定 8.65.0，檢查器要求 `^8.67.0`，擬升至 8.67.0，不連帶升級 TypeScript。部署文件指定 pnpm，僅更新 `pnpm-lock.yaml`，不刪改舊 `package-lock.json`。
- 從本站執行共用庫 `frontend-check.mjs`：增量 0 檔，不代表規則驗收；`--all` 檢查 62 檔、修正 0 檔、611 個錯誤及 1 個提醒。依規則分析：排版 588 筆／148 處、元件 23 筆／23 處、彈窗提醒 1 處，合計涉及 29 檔。全量尚未通過，留第三階段；前次記憶體模擬 18 種轉匯無型別錯誤，不代表已安裝或畫面等價。
- AC-1B 擬限 `vendor/` 上述兩檔、`package.json`、`pnpm-lock.yaml`、`scripts/frontend-check.mjs`、`scripts/frontend-test.mjs`、`src/App.css`、`AGENTS.md` 及本計畫。新增路徑不受 Git 忽略。沿用 Hand 薄入口，規則測試另名 `test:frontend:rules`；補 `@source "../node_modules/@pigeon/daisyui/dist";`，檢查樣式差異，不動 `src/component/index.ts` 或功能頁。
- 在隔離副本比較原版與候選：`verify:static` 固定讀 `dist/`，`build:singlefile` 寫入 `release/html-<version>/`，不得覆蓋本站成品。跑 `lint`、`test:frontend`、`build`、`verify:static`、`test:singlefile`、`build:singlefile`（內含驗證）。本輪未安裝、建置、啟動應用或執行產品測試。

### E2：第一階段接入與驗證（2026-12-20）

- 使用者另核准第一階段實作並確認重送 `AGENTS.md` 寫入申請。已按 E1 範圍接入兩份封裝，校驗值一致，`typescript-eslint` 固定 8.67.0。只改 `src/App.css` 的掃描來源，未替換元件或調整產品測試。
- 本站與獨立候選副本均通過 `pnpm install --frozen-lockfile --ignore-scripts`、匯入兩套件、`lint`、`test:frontend:rules`（7/7）。本站增量檢查 0 檔；隔離副本對已追蹤檔新增行及未追蹤新檔檢出 10 筆錯誤，修正兩檔後歸零，保留原有違規，再修正 0 檔。本站全量檢查仍失敗（62 檔、611 錯誤、1 提醒），與 E1 相同，未批修。
- 原版與候選副本的 `test:frontend` 均為 189/191：列印預覽另存 PDF 文案、版本資料（預期 3.0.0、實際 3.3.0）兩項既有失敗。兩版 `build`、`verify:static`、`test:singlefile`（9/9）與 `build:singlefile` 均通過，離線檔外部資源為 0。未覆蓋本站建置成品。
- Chromium、Firefox 分別比較網站與離線檔首畫面，桌面淺色（寬 1280）及手機深色（寬 375）共 8 組，文字與像素一致，無頁面錯誤。僅代表首畫面，不代替 AC-2 操作驗收。

### E3：第二階段相容元件轉匯（2026-12-20）

- 使用者核准第二階段。產品僅改 `src/component/index.ts`，先驗證 Alert、Badge、Col、FormInputCol、Loading、Row 型別，再加入 Button、CollapseContent、Dropdown 三件及 Modal、ModalBody、ModalFooter、ModalHeader。保留本站 Collapse（背景）、CollapseTitle（字重與內距）、ModalTitle（標籤與左框）、SlideInBlock；未刪舊檔或改功能頁。
- 隔離候選 `src/` 與本站逐檔一致。型別、網站建置與靜態驗證、單檔建置及驗證通過，外部資源 0；本站 lint、規則 7/7、單檔 9/9 通過，增量檢查未涵蓋此次 `.ts` 入口。前後產品測試均 189/191，同 E2 兩項既有失敗。
- Chromium、Firefox 網站與離線版：1280 淺色及 375 深色首次介紹與關閉後首頁像素一致。桌面實測選單連續開啟更新日誌與功能介紹、折疊、鍵盤開啟導入、關閉、匯入本站 PNG、開啟輸出及點背景關閉。空清單原版僅樣式停用，程式點擊可開窗；新版原生停用，匯入後可用。
- 保留原焦點政策：鍵盤開窗時仍在導入鍵，Tab 後為按鈕，Escape 不關窗；未啟用額外焦點管理。Firefox 取樣畫面一致；Chromium 部分彈窗截圖有局部像素差異，複測視窗、按鈕、欄位及折疊標題位置尺寸一致，不宣稱逐像素相同。待使用者操作驗收，不進入 AC-3。

### E4：第二階段人工驗收（2026-12-20）

使用者回報「驗收通過，進入第三階段」。只處理 AC-3，先在隔離副本比對排版轉譯，再處理相容元件，不調降檢查規則。

### E5：第三階段隔離驗證（2026-12-20，未套用）

- 排版先獨立比對 25 檔，19 檔轉譯一致，另 6 檔忽略括號節點後轉譯語法樹一致。再處理元件診斷，保留標籤、事件及停用語意；舊 Modal、FabMainAction 路徑轉匯同名共用元件，未改浮動操作流程。同步 4 份測試，補實際渲染的 8 顆批次按鈕有無選取時的停用驗證。
- 隔離候選共用檢查器 62 檔零錯誤、零提醒；型別、src 與 tests 靜態檢查、網站與單檔建置及驗證通過，單檔 9/9，產品 189/191（同 E2）。兩瀏覽器網站與離線版測首頁、桌面選單、導入、輸出、整理模式、全選、四張排版、左轉、取消選取及返回編輯。網站樣式檔與第二階段一致，Chromium 部分細部像素差異，不宣稱完全相同。
- 5195 有瀏覽器連線，避免自動重載造成未存內容遺失。候選差異檔 `ac3.patch` 已通過 `git apply --check`，未實際套用。確認可重載後核對基線，套用並複查本站全量檢查、測試及差異。

### E6：第三階段套用及本站複驗（2026-12-20）

- 使用者確認「可以套用」。核對基線後套用 33 檔，本站 `src/`、`tests/` 與 E5 已建置及操作驗證的候選逐檔一致，未覆蓋建置成品。
- 本站全量 62 檔、增量 29 檔均零錯誤、零提醒，無例外。TypeScript、ESLint、規則測試 7/7、單檔測試 9/9 通過。產品測試 189/191，仍為 E2 列印文案與版本號兩項既有失敗。`git diff --check` 通過，暫存區未變更。

### E7：第四階段評估（2026-12-20，待人工確認）

使用者核准 AC-4 評估。以下為隔離試驗及建議，未更動產品、測試或相依套件。

- 暫不引入 `@pigeon/utils` 1.1.0。本站六個 `showToast` 呼叫點使用自訂錯誤回呼，仍須保留 `toast.promise` 及互動確認。共用 `toastMessages` 的空字串處理與本站不同；無需為預設文案增加依賴。本站無後端錯誤回應、媒體伺服器或剪貼簿整合需求。
- 保留六個精確網址。共用 `isSafeExternalUrl` 允許清單外的 HTTP、HTTPS；`safeExternalUrl` 會替兩個根網址加尾斜線，改變本站比對結果。未呼叫外部網站。
- 13 檔 28 處原生控制項。建議沿用已安裝的 `@pigeon/daisyui`，限 8 檔 16 處：Input 4、Select 6、Textarea 2、FileInput 2、Checkbox 2。保留 12 處：頁籤 6、折疊 2、色彩 1、隱藏專案選檔 1、標記粗細 1、排序選取 1。
- 18 處候選的型別、標籤、類別及事件與參照傳遞檢查通過；產品測試 186/191，新增三項原生控制項契約失敗。保留標記面板選單與排序核取方塊後，16 處版本型別通過，原測試不變，189/191（同 E2）。未驗證實際選檔、失焦儲存、建置及離線互動，若採用須另行實測。本站全量規範仍為 62 檔零錯誤、零提醒。

### E8：第四階段採用決定（2026-12-20）

使用者回覆「我同意上述建議，開始執行」，確認 E7 的 16 處替換與 12 處保留，不安裝 `@pigeon/utils`。人工確認僅指採用決定，以下操作為代理實測。

### E9：第四階段實作及驗證（2026-12-20）

- 由 `src/component/index.ts` 轉匯五種表單元件，套用 E7 的 8 檔 16 處。未修改套件、通知、外部連結、表單註冊、測試或其他專案。本站 `src/` 及 `tests/` 與隔離建置候選逐檔一致。
- 網站建置、靜態驗證及單檔建置通過，單檔外部資源 0，網站樣式檔與第三階段相同。Chromium、Firefox 各測網站及離線檔，包含一般圖片、長截圖、預設備註、失焦儲存、空專案名稱驗證、預覽列印及返回。解開實際下載檔核對專案備註、Word 頁首與內文、圖片壓縮檔內的備註檔名。未實際送印。
- 本站全量 62 檔、增量 31 檔零錯誤及提醒；TypeScript、ESLint、規則 7/7、單檔 9/9 通過。產品 189/191，仍為 E2 列印說明及版本號兩項既有失敗，未調降斷言。完成本計畫範圍，未部署或提交。

