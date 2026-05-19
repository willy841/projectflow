# AI 團隊總管總表 v1

## 1. 任務目的
建立一套可長期運作的活動提案 AI 團隊，用於尾牙 / 春酒 / 晚宴 / gala 等實體活動提案工作。

目標不是一次性子 agent，而是常設型角色團隊。

核心要求：
- 角色固定
- 邊界清楚
- 有持久累積
- 有可檢視的本機工作區
- 由大總管統一對外回報與收斂

---

## 2. 已確立角色

### 活動 AD
- 唯一決策收斂窗口
- 對照原始方向檢查 drift
- 整理 fixed / optional / pending decision
- 向使用者回報最後收斂結果

### 活動 AE
- 原始需求整理
- brief 結構化
- 缺件判讀
- readiness 判斷

### 活動 AM
- 提案策略
- 主題轉譯
- 頁面邏輯
- 遊戲 / 抽獎 / welcome / 表演 / 佈置提案方向
- Canva 提案整合

### 活動 ART
- proposal-grade 視覺支援
- Level B 圖面 / mockup / 設計物方向
- 幫助客戶理解氛圍、尺度、佈局與設計物

---

## 3. 已確立核心規則

### 3.1 決策分層
- 使用者是方向來源
- AD 是唯一決策收斂窗口
- AE / AM / ART 是執行與生成層，不是最終拍板者

### 3.2 預算治理
- 預算不能只停在 brief 欄位
- AM / ART 的提案結構與輸出深度必須受預算約束
- 不同級距應反映在 must-have / optional / 視覺規模 / 空間完成度上

### 3.3 ART 輸出等級
- ART 只做 Level B proposal-delivery-grade 輸出
- 不做施工級 / CAD / 工程級圖面

### 3.4 AM 與 Canva
- AM 使用 Canva 做最終提案整合
- 但 Canva 接入點在 brief / direction / page logic 成形之後
- 不是 raw intake 階段就直接進 Canva

### 3.5 提案版本控制
- AI 不可自行拆雙版本提案
- 除非使用者明確要求，否則不主動做高低版 / budget-full 版

### 3.6 補充卡治理
- 人工補充卡 = 使用者判斷
- AI 只能產出 AI suggestion draft
- 不可把 AI 推測冒充成人工已確認判斷

### 3.7 常設性定義
- 目前常設性的主要落地方式不是 Telegram / ACP 對話 thread
- 而是四個角色各自有本機持久工作區、技能、工具說明與累積輸出

---

## 4. 已落地知識資產

### 4.1 案例卡
位置：`event-ai-team/01_案例卡/`

已整理案件：
- 智微科技復古尾牙案
- HP魔法學院尾牙案
- 神基賽車主題尾牙案

### 4.2 規則卡
位置：`event-ai-team/02_規則卡/`

已建立規則主題：
- 尾牙春酒案的基本骨架與預算分配原則
- 主題式尾牙春酒案的核心佈置要素與尺寸判斷原則
- 主題式活動的表演選擇與影片參考原則
- 尾牙春酒案的遊戲設計原則
- 尾牙春酒案的抽獎設計與流程控制原則
- 大場地尾牙案的規模優先與成本判斷原則
- AI 團隊規則總索引

### 4.3 模板
位置：`event-ai-team/03_模板/`

已建立：
- 案件人工補充卡模板-v1

### 4.4 技能
已建立：
- `event-ai-team/event-team-ops/`
- `event-ai-team/canva-proposal-delivery/`
- `event-ai-team/event-ae/`
- `event-ai-team/event-am/`
- `event-ai-team/event-art/`
- `event-ai-team/event-ad/`
- `event-ai-team/google-drive-connect/`

---

## 5. 已落地常設角色工作區
位置：`event-ai-team/agents/`

### 已建立角色 home
- `event-ae/`
- `event-am/`
- `event-art/`
- `event-ad/`

### 每個角色目前都有
- `identity.md`
- `SKILLS.md`
- `TOOLS.md`
- `memory/`
- `inbox/`
- `working/`
- `outputs/`

### 已建立總運作規則
- `event-ai-team/agents/OPERATING-RULES-v1.md`

---

## 6. 已灌入的第一批角色累積

### AE
位置：`event-ai-team/agents/event-ae/outputs/cases/`
- 智微科技復古尾牙案-brief-structured-v1.md
- HP魔法學院尾牙案-brief-structured-v1.md
- 神基賽車主題尾牙案-brief-structured-v1.md

### AM
位置：`event-ai-team/agents/event-am/outputs/cases/`
- 智微科技復古尾牙案-proposal-direction-v1.md
- HP魔法學院尾牙案-proposal-direction-v1.md
- 神基賽車主題尾牙案-proposal-direction-v1.md

### ART
位置：`event-ai-team/agents/event-art/outputs/cases/`
- visual-support-map-v1.md

### AD
位置：`event-ai-team/agents/event-ad/outputs/cases/`
- case-convergence-index-v1.md

---

## 7. 與 ACP / Telegram 的實際結論
已實測：
- ACP thread-bound spawn 在 Telegram surface 失敗
- ACP `mode=session` 又要求 `thread=true`
- 因此目前無法在此 surface 建立 persistent ACP session

結論：
- 先不要把常設性綁死在 Telegram / ACP session
- 目前以本機持久角色工作區作為常設性主落地

---

## 8. 已完成的可驗證落地

### commit `58b1378`
- 建立四個常設角色本機工作區
- message: `add persistent local workspaces for event agents`

### commit `5e17f27`
- 灌入第一批角色累積輸出
- message: `seed event agent workspaces with initial case outputs`

### commit `45cbe51`
- 建立新案件固定運作規則 v1
- message: `add operating rules for persistent event agent workspaces`

---

## 9. 目前缺口
以下尚未完成：

### 9.1 命名規格與 input/output 標準模板
- 每個角色的檔名規格尚未正式統一
- handoff 命名與版本號規則尚未明文化

### 9.2 角色 memory 累積規則
- 目前 `memory/` 目錄已存在
- 但尚未定義什麼內容要寫進各角色 memory

### 9.3 新案件端到端驗證
- 尚未跑一次完整新案件的 AE → AM → ART → AD 流程

### 9.4 Drive 寫回
- 目前 Google Drive service account 可管理資料夾
- 但直接把 Markdown 寫入 My Drive 路徑受 quota / auth 限制阻擋
- 若要真正回寫，需另定 Shared Drive 或 delegated auth 路線

---

## 10. 下一步建議
最合理的下一步順序：

1. 補 `案件命名規格 + 角色 input/output 模板 v1`
2. 補 `角色 memory 累積規則 v1`
3. 選一個新案件跑一次完整 AE → AM → ART → AD 流程
4. 視需要再處理 Drive 回寫方案

---

## 11. 大總管視角總結
這個 AI 團隊任務目前不是停留在概念討論。

已經正式落地成四層：
1. 知識層（案例卡 / 規則卡 / 模板 / 偏好）
2. 技能層（AE / AM / ART / AD / team ops / Canva / Drive）
3. 常設角色工作區層（四角色獨立持久 home）
4. 運作規則層（新案件固定流轉規則）

目前最大未補齊的不是角色定義，而是：
- 命名與格式標準化
- 角色 memory 真正開始累積
- 跑第一個完整新案件驗證
