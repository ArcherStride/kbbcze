> 📡 **free trading signals — daily picks** · [open →](https://194-242-56-10.sslip.io/m/gh)

![OctopusBeak banner](docs/assets/octopusbeak-readme-banner.webp)

# OctopusBeak

[English](README.en.md)

Bring the data scattered across your bank accounts, brokerage accounts, and e-invoices back to your own Mac. OctopusBeak opens financial services websites, downloads statements, and organizes them into a local ledger, so you can see your assets, liabilities, and spending — and the cash flow of every account — in one place.

## Download and install

Only the **macOS Apple Silicon (arm64)** version is available right now. Windows, Linux, and Intel Macs are not yet supported.

[Download the latest OctopusBeak release](https://github.com/WangWilly/OctopusBeak/releases/latest)

1. Download the DMG from the latest release page.
2. Open the DMG and drag OctopusBeak into Applications.
3. Launch OctopusBeak from Applications.

Installing from the DMG is recommended. A ZIP is also available, along with `SHA256SUMS.txt` so you can verify the file.

## What you can do with it

### See assets and liabilities in a single overview

The overview brings together imported bank deposits, foreign currency, funds, securities, crypto assets, and loans. Snapshot history keeps a day-by-day record of changes, so you can also see your asset allocation and debt exposure.

![OctopusBeak overview](site/assets/screens/overview.webp)

### Follow asset changes and account details

The assets page groups by bank, fund, brokerage, crypto asset, and foreign currency. You can view balance trends and drill down into transactions or holdings; account history and statement charts zoom interactively. Assets with no source to collect from — such as cash, property, insurance, vehicles, and the labor pension personal account — can be added manually with a note on the valuation basis; manual assets count toward net worth and are marked "Manual."

![OctopusBeak assets page](site/assets/screens/assets.webp)

### Stay on top of credit cards and loans

The liabilities page lists balance trends, upcoming payments, and credit utilization for credit cards and loans. You can filter by credit card or loan, then view the transactions, history, and statements of a single account.

![OctopusBeak liabilities page](site/assets/screens/liabilities.webp)

### Organize e-invoices and account spending

The spending page puts e-invoices and account spending side by side, with totals by month and category. You can review invoice line items one by one and correct their categories yourself; "Organize categories" lists the past 12 months of uncategorized spending, which you can group by merchant and apply to several entries at once. An invoice and the payment record for the same purchase can be merged in "Merge entries," and are counted only once after merging.

![OctopusBeak spending page](site/assets/screens/spending.webp)

### See the cash flow of every account

Cash flow puts the ins and outs of all accounts over a period on a single page: inflows minus outflows is the money left over for that period, broken down by category. Moving money between your own accounts doesn't count as income or expense: when both sides are marked as transfers, they're paired automatically; other transfers where one outgoing and one incoming amount match and are within 3 days of each other, plus currency exchanges and transactions in another currency within 3 days, are listed as pending confirmation for you to check. You can also pair a single transaction manually — the app lists the likely counterpart — and undo a wrong pairing. Account net change lists how much each account gained or lost over the period, and clicking one filters the cash flow. Daily cash flow is searchable, and you can edit a single transaction's category, split it, add notes and tags, and export to CSV.

![OctopusBeak cash flow](site/assets/screens/cash-flow.webp)

### Collect data from the desktop app

The automation page is the one place for data sources, credentials, and run history. Each source can be enabled individually, and you choose which statement types to collect. With "Daily scheduled collection" turned on, the app syncs all enabled sources at the specified time while it's open, and sends a notification after each sync describing the result and any sources that need your attention; manual syncs notify you while you're away from the app. Foreign currency and crypto asset exchange rates update automatically once a day.

![OctopusBeak credential settings](site/assets/screens/credentials.webp)

## First-time use

1. Open OctopusBeak and choose your language and whether to begin setup on the welcome screen.
2. Choose a data source, then enter your credentials and the statement types you want to collect.
3. Run data collection. CAPTCHAs requested by the website are recognized automatically by the app on your Mac. Some sources need extra preparation:
   - Cathay United Bank and TDCC e-Passbook: complete device registration once in the login settings before the first sync. TDCC trusts only one device at a time, and every sync logs you out of the TDCC mobile app; if you log back in on the mobile app, you'll need to register again before the next sync.
   - Yuanta Securities: first install Yuanta's official ServiSign security component as described in the login settings.
4. After the app verifies source integrity, acceptable data is written directly to the local database.
5. Return to the overview to see the results.

The app remembers your progress through initial setup. Closing it partway through is fine — you can pick up where you left off next time, and you can start over from settings later.

## Supported data sources

| Data source | Data that can be collected |
| --- | --- |
| Taipei Fubon Bank (Fubon) | TWD deposits, credit cards, loans |
| E.SUN Bank (ESun) | Credit cards |
| Yuanta Bank (Yuanta) | TWD deposits, foreign currency, loans, credit cards, funds |
| Yuanta Securities (Yuanta Trade) | Holdings and trade records |
| Cathay United Bank (Cathay) | TWD deposits, foreign currency |
| Hua Nan Bank (HNCB) | TWD deposits |
| CTBC Bank (CTBC) | TWD deposits |
| Chunghwa Post (Post Office) | TWD deposits |
| Bank SinoPac (SinoPac) | TWD deposits, foreign currency |
| LINE Bank | TWD deposits, foreign currency |
| E-Invoice (E-Invoice) | Invoices and purchased items |
| MAX / MaiCoin | Crypto asset balances and trade records |
| Binance (Binance) | Spot and funding wallet balances, deposit/withdrawal and transfer records, trade history for held assets |
| TDCC e-Passbook (TDCC e-Passbook) | Securities, funds, settlement accounts |

Foreign currency transaction details are currently supported for SinoPac, Yuanta, Cathay United Bank, and LINE Bank.

### Preview sources

After turning on "Preview test features" in settings, you can connect the following sources, which have not yet been verified with a real account. This is an experimental feature.

| Data source | Data that can be collected |
| --- | --- |
| Next Bank (Next Bank) | Deposits, time deposits |
| Shin Kong Bank (Shin Kong Bank) | Deposits, time deposits, credit cards |
| Rakuten International Commercial Bank (Rakuten) | Deposits, loans |
| Mega Bank (Mega Bank) | Deposits, credit cards, loans |
| Taishin Bank (Taishin) | Deposits, credit cards |
| O-Bank (O-Bank) | Deposits, time deposits |
| First Bank (First Bank) | Deposits, time deposits, credit cards |
| KGI Bank (KGI Bank) | Deposits |
| Far Eastern International Bank (Far Eastern International Bank) | Deposits |
| Union Bank New New Bank (Union Bank) | Deposits, loans |
| CTBC Bank (CTBC) | Credit cards, foreign currency |
| Cathay United Bank (Cathay) | Credit cards, time deposits, loans, collected together with the existing source login |
| Hua Nan Bank (HNCB) | Credit cards, collected together with the existing source login |
| Bank SinoPac (SinoPac) | Credit cards, loans, collected together with the existing source login |
| E.SUN Bank (ESun) | Deposits, collected together with the existing source login |
| Taipei Fubon Bank (Fubon) | Foreign currency, collected together with the existing source login |

Preview data is stored separately from verified data. Preview balances count toward assets, liabilities, and net worth, and are marked as preview; preview transactions appear only in that account's details and are not included in spending or categories. Turning off preview test features hides preview sources and their data, but the data is kept — you can delete preview data from "Reset ledger" in settings.

## Your data stays on your device
帳務資料、自動化設定與執行摘要都存放在本機資料庫。App 在記憶體中處理來源內容，不另外保存來源下載檔、產生的 CSV／JSON 或原始日誌；結構化執行事件保留 30 天。帳本變大時，可以在設定中「清理應用資料」壓縮帳本、釋放磁碟空間，帳戶、交易與設定不會改變；也可以選擇保留清理前的備份 60 天。登入資料也只存在你的 Mac，並由 Electron `safeStorage` 加密；如果系統無法安全加密，OctopusBeak 會停止啟動，不會把密碼寫成明文。

CAPTCHA、OTP、工作階段 Cookie 與其他驗證資訊不會交給模型處理。CAPTCHA 由裝置上的辨識程式在本機解答，語音 CAPTCHA 也在本機進行語音辨識；無法自動完成的驗證會讓該次收集失敗並顯示原因。

預覽來源執行失敗時，你可以在執行紀錄中「分享結構報告」，協助改善該來源。報告只描述回應的欄位結構，不含帳號、姓名、金額、日期或其他內容。你檢視完整報告後，自行貼到預先開好的公開 GitHub issue；App 本身不會傳送任何資料。

### 匿名使用統計（預設關閉）

App 會跳出視窗詢問你一次是否開啟「使用統計」，預設不開啟；之後也可以在設定中變更。只有在你開啟後，App 才會每天傳送一次匿名回報，內容只有 App 版本、macOS 版本（只到次版本）、macOS 語言（中文或英文），第一次開啟 App 的週次，以及前一週內各資料來源失敗的次數、錯誤代碼與失敗階段，用來統計有多少人持續使用、哪些來源出了問題。回報不含任何帳務資料、登入資料或執行結果，也沒有裝置識別碼；伺服器只保存每日加總後的數字，保留兩年，不保存單筆回報或 IP 位址。接收端 Cloudflare 和任何網站一樣看得到連線的網路位址。你可以在設定中查看下一次回報的完整內容，並隨時關閉。

### 回報錯誤（由你決定是否送出）

執行失敗時，執行紀錄裡的錯誤旁有「回報這個錯誤」按鈕。按下後會先顯示將送出的完整內容，只有在你按下「送出」後才會傳送。內容包含資料來源、錯誤代碼、失敗階段、App 與 macOS 版本，以及錯誤發生在 App 程式碼哪個位置的技術紀錄；不含登入資料、帳號、金額、交易，也不含銀行網站回傳的錯誤訊息。你可以選擇加上說明和 email，說明中連續六位以上的數字會在送出前自動遮蔽。回報保留一年，只有開發者看得到。

### 更新檢查（預設開啟）

正式版 App 會在啟動後與每 6 小時向 GitHub 查詢是否有新版本。有新版本時，側邊欄會出現「下載更新」；約 430 MB 的下載只在你按下後才開始，或在設定中開啟「自動下載更新」後自動開始。側邊欄會顯示下載進度，準備好後顯示「重新啟動以更新」；重新啟動或結束 App 時才會安裝，不會自己重新啟動。查詢與下載都直接連到 GitHub，不經過我們的伺服器，也不帶任何資料或識別碼；GitHub 和任何下載一樣看得到連線的網路位址，以及這台 Mac 正在使用 OctopusBeak。你可以在設定中關閉更新檢查，或手動檢查。App 需要放在「應用程式」資料夾才能更新。

## 開發者資訊

<details>
<summary>從原始碼執行</summary>

專案文件的權威來源與維護方式請見[文件索引](docs/README.md)。

```bash
npm install
npm run typecheck
npm run desktop:dev
```

桌面介面僅支援 Electron，並從 `#/overview` 載入靜態渲染器。

開發啟動器會監督該次 Electron 程序群組；關閉、外接磁碟失聯與錄影後清理方式請見[桌面開發生命週期](docs/runbooks/desktop-development.md)。

建立未簽署的本機應用程式：

```bash
npm run desktop:package
open out/OctopusBeak-darwin-arm64/OctopusBeak.app
```

簽署與公證流程請參閱[桌面版發行文件](docs/desktop-release.md)。

</details>

<details>
<summary>CLI 與本機帳本</summary>

正式工作流程由桌面 App 啟動。開發 typed workflow 時，使用專案 CLI 與測試 fixture：

```bash
npm run workflow:dev -- help
npm run workflow:dev -- list
npm run workflow:dev -- fixture
```

新增與測試 workflow 的步驟請參閱[開發指引](docs/agents/workflow-development.md)。正式的銀行、發票與同步工作請從桌面 App 的自動化介面執行。

開發版與安裝版都把金融資料存在 `~/Library/Application Support/OctopusBeak/data/pglite/`。設定 `OCTOPUSBEAK_USER_DATA` 可改用其他資料目錄。

</details>

<details>
<summary>專案路徑與檢查指令</summary>

| 路徑 | 用途 |
| --- | --- |
| `src/workflows/` | 銀行與來源工作流程定義；正式工作由桌面 App 的 typed runtime 執行 |
| `src/ledger/` | 來源解析、PGlite 儲存與財務查詢 |
| `src/lib/overview/`、`src/lib/assets/` | 總覽與資產介面 |
| `src/lib/liabilities/` | 負債介面 |
| `src/lib/spending/` | 電子發票與消費介面 |
| `src/lib/automation/` | 自動化介面與伺服器端輔助程式 |
| `src/lib/preview-sources/` | 預覽來源工作流程與預覽資料讀寫 |
| `src/lib/settings/` | 設定介面 |
| `electron/` | Electron 主程序與執行環境輔助程式 |
| `~/Library/Application Support/OctopusBeak/` | App 執行資料，含 `data/pglite/` 本機帳本 |

提交變更前請執行：

```bash
npm run typecheck
npm run build
npm run privacy-check
npm run secrets-check
```

</details>


---

### 📡 Follow

free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
