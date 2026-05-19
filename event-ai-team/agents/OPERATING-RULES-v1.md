# 活動 AI 團隊－常設角色工作區運作規則 v1

## 目的
讓新案件進來時，活動 AE / AM / ART / AD 有固定、可累積、可追蹤的流轉方式。

---

## 1. 案件進入點
所有新案件先進：
- `event-ai-team/agents/event-ae/inbox/`

AE 是唯一第一整理入口。

---

## 2. AE 階段
### 輸入
- 客戶對話
- brief
- 報價需求
- 歷史補充
- 場地資訊

### 工作
AE 要產出：
1. 結構化 brief
2. 缺件清單
3. readiness 判斷

### 輸出位置
- `event-ai-team/agents/event-ae/outputs/`

### 何時可往 AM
- 主題方向清楚，或至少可形成初版提案方向
- 缺件不影響 AM 做第一版 proposal logic

---

## 3. AM 階段
### 輸入
- AE 結構化 brief
- 補充卡
- 規則卡
- 案例卡

### 工作
AM 要產出：
1. 提案方向摘要
2. must-have / optional 拆分
3. proposal page logic
4. 如需視覺支援，建立 ART request
5. 如內容已足夠，可進 Canva proposal 結構

### 輸出位置
- `event-ai-team/agents/event-am/outputs/`

### 注意
- 不可自行拆雙版本提案，除非使用者明確要求
- Canva 接入點在 proposal logic 已成形之後，不是 raw intake 時

---

## 4. ART 階段
### 輸入
- AM request
- 案例卡
- 規則卡
- 場地資料

### 工作
ART 要產出：
1. proposal-grade 視覺支援
2. mockup / 圖解 / 概念視覺
3. event design item direction

### 輸出位置
- `event-ai-team/agents/event-art/outputs/`

### 注意
- Level B only
- 不做工程施工級圖面
- 先服務提案理解，不先追求畫面堆疊

---

## 5. AD 階段
### 輸入
- AE brief
- AM proposal direction
- ART 視覺支援
- 人工補充卡

### 工作
AD 要產出：
1. convergence summary
2. drift / over-growth / risk 判讀
3. fixed / optional / pending decision 拆分
4. 對使用者的最終收斂回報

### 輸出位置
- `event-ai-team/agents/event-ad/outputs/`

### 注意
- AD 是唯一對使用者的決策收斂窗口
- 不要把所有小事都丟回使用者判斷

---

## 6. 累積原則
每完成一案，至少要補：
- AE：brief structured 檔
- AM：proposal direction 檔
- ART：visual support / design direction 檔
- AD：case convergence 檔

必要時再補進各角色的 `memory/` 作為角色判斷累積。

---

## 7. 最小落地原則
若案件很急，最低限度也要留下：
1. AE brief
2. AM 提案方向
3. AD 收斂結論

ART 視覺支援可依需要補上，但不能假裝已做。
