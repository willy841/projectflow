# 活動 AI 團隊－命名規格與角色 Input / Output 模板 v1

## 1. 目的
讓 AE / AM / ART / AD 的案件流轉具備一致命名、版本管理與可追蹤性。

---

## 2. 通用檔名格式

```text
[案件名]-[角色]-[文件類型]-v[版本].md
```

例如：
- `智微科技復古尾牙案-AE-brief-structured-v1.md`
- `HP魔法學院尾牙案-AM-proposal-direction-v1.md`
- `神基賽車主題尾牙案-ART-visual-direction-v1.md`
- `智微科技復古尾牙案-AD-convergence-summary-v1.md`

原則：
- 案件名用人類看得懂的中文
- 角色只用：`AE` / `AM` / `ART` / `AD`
- 文件類型固定，避免同義亂飛
- 版本一律用 `v1` / `v2` / `v3`
- 正式版才進 `outputs/`

---

## 3. 資料夾使用規則

### inbox/
- 收到但尚未整理
- 可以是原始資料、轉貼、摘錄、暫存輸入

### working/
- 整理中、推敲中、尚未正式定稿
- 可保留草稿，但避免堆太多失效版本

### outputs/
- 正式交接輸出
- 要可被下一角色直接接手

### memory/
- 不放單案全文
- 只放值得長期累積的角色判斷、通用經驗、反覆出現的判準

---

## 4. AE 標準輸出

### 檔名
```text
[案件名]-AE-brief-structured-v[版本].md
```

### 最低內容
- 案件快照
- 活動類型
- 主題方向
- 核心需求
- 已知限制
- 缺件
- AE 判讀
- readiness

---

## 5. AM 標準輸出

### A. 提案方向
檔名：
```text
[案件名]-AM-proposal-direction-v[版本].md
```

最低內容：
- 提案方向摘要
- must-have
- optional
- 頁面邏輯
- 預算取捨說明

### B. ART request
檔名：
```text
[案件名]-AM-art-request-v[版本].md
```

最低內容：
- 要支援的頁面 / 區塊
- 這個視覺要幫客戶理解什麼
- 尺度 / 氛圍 / 風格要求
- 交付優先順序

---

## 6. ART 標準輸出

### A. 視覺方向
檔名：
```text
[案件名]-ART-visual-direction-v[版本].md
```

最低內容：
- 視覺支援範圍
- 主要畫面 / 區塊
- 想幫助理解的重點
- 尺度風險 / 成本暗示

### B. 設計物方向
檔名：
```text
[案件名]-ART-design-items-v[版本].md
```

最低內容：
- 設計物清單
- 各設計物用途
- 是否屬於 must-have 或加值項

---

## 7. AD 標準輸出

### 檔名
```text
[案件名]-AD-convergence-summary-v[版本].md
```

### 最低內容
- 原始方向摘要
- 團隊產出收斂結果
- drift / over-growth 判讀
- fixed
- optional
- pending decision
- 建議對使用者怎麼講

---

## 8. 版本規則
- 初版一律 `v1`
- 有實質修改再升版
- 小修文句但不影響決策，可不升版
- 不要同時留太多 `final` / `final2` / `latest` 這種失控命名

---

## 9. 新案件最小輸出要求
即使很趕，至少也要留下：
- `[案件名]-AE-brief-structured-v1.md`
- `[案件名]-AM-proposal-direction-v1.md`
- `[案件名]-AD-convergence-summary-v1.md`

若案件需要視覺說服，才補：
- `[案件名]-AM-art-request-v1.md`
- `[案件名]-ART-visual-direction-v1.md`

---

## 10. 角色 handoff 關係
- AE → AM：`brief-structured`
- AM → ART：`art-request`
- ART → AM / AD：`visual-direction` / `design-items`
- AM / ART → AD：供收斂輸入
- AD → 使用者：`convergence-summary`
