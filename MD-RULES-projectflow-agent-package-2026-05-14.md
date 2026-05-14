# MD-RULES — projectflow agent package — 2026-05-14

Status: active
Scope: `projectflow` / `project-mgmt` 專屬規則包
Purpose: 將 `projectflow` 專屬治理、續接、成熟度、環境與資料治理規則獨立封裝，避免常駐污染其他任務。

---

## 1. 啟動入口（2026-05-12 封裝版）

只要任務涉及 `projectflow` / `project-mgmt`，先讀：
1. `MD-PACKAGE-projectflow-system-bundle-entrypoint-2026-05-12.md`

再依其指引進入：
- `MD-GOVERNANCE-projectflow-staging-production-and-context-isolation-2026-05-12.md`
- `MD-INDEX-projectflow-system-package-and-context-boundary-2026-05-12.md`
- `MD-OPERATIONS-projectflow-full-system-playbook-2026-05-12.md`
- 以及其指向的治理、deployment、runtime、DB、handoff 文件

若任務不是 `projectflow`，不可主動載入這整包內容，也不可讓它污染其他一般對談。

---

## 2. 續接必讀順序（2026-05-11 治理架構版）

凡是要續接 `projectflow`，不可只憑印象、不可只翻單一 handoff、也不可直接從早期 spec 或 UI 檔起手。

### 強制規則
- 每次新對話 / 新 session，只要要碰 `projectflow`，都必須先讀：
  1. `MD-MASTER-projectflow-system-source-of-truth.md`
  2. `MD-INDEX-projectflow-governing-document-architecture-2026-05-11.md`
  3. `MD-INDEX-projectflow-active-secondary-historical-map-2026-05-11.md`
  4. `MD-SUMMARY-projectflow-current-system-one-page-2026-05-11.md`
  5. `MD-INDEX-projectflow-missing-legacy-reference-audit-2026-05-11.md`
- 不可跳過這五份入口，直接讀單一 handoff、單一 spec 或單一 UI 檔。
- 若新舊文件衝突，優先依上述五份入口與其指向的 Active 主線文件判斷。

### 新 session 的最小安全讀法
在五份治理入口之後，至少再讀：
6. `MD155-projectflow-single-track-acceptance-first-and-production-freeze-rule-2026-04-20.md`
7. `MD156-projectflow-project-document-routing-and-dispatch-trade-linkage-rules-2026-04-24.md`
8. `MD157-projectflow-vendor-financial-source-formalization-and-vendor-detail-performance-investigation-2026-04-24.md`

如需判斷成熟度 / 現況：
- `MD158-projectflow-acceptance-rules-fixes-and-v2-suite-consolidation-2026-04-26.md`
- `MD163-projectflow-current-maturity-and-next-step-management-summary-2026-04-26.md`
- `MD164-projectflow-acceptance-data-governance-and-pre-production-read-order-index-2026-04-26.md`

如需碰驗收 / source-of-truth / cross-page consistency：
- `MD167-projectflow-acceptance-entry-map-and-do-not-misuse-list-2026-04-27.md`
- `MD168-projectflow-formal-acceptance-script-structure-2026-04-27.md`
- `MD171-projectflow-whole-system-acceptance-framework-source-of-truth-and-cross-page-consistency-matrix-2026-05-05.md`
- `MD172-projectflow-source-of-truth-test-gap-matrix-2026-05-05.md`
- `MD173-projectflow-cross-page-consistency-regression-pack-spec-2026-05-05.md`

如需碰最新工程收斂主線：
- `MD203` ~ `MD210`

---

## 3. 專屬成熟度判讀

- `projectflow` 現在是正式成熟系統，不是早期探索期。
- 主線不是先把頁面做起來，而是：
  - 現行規則維持
  - 成熟度判讀
  - 全站驗收體系
  - formal truth 收斂
  - local / fallback / bridge 殘留鏈退休
- `MD203~210` 是現在工程主線的一部分。

### 明確禁止事項
- 不可只讀 `MD21`、`MD26` 或任何早期 handoff 就開始判斷現在規則。
- 不可依賴舊文件中的閱讀鏈。
- 不可把 Historical 層文件當主入口。

### 歷史回查層（只能回查，不可主導現在）
典型 Historical 文件包括：
- `MD1`
- `MD10`~`MD17`
- `MD21`
- `MD26`
- 多數 `MD28`~`MD107`

---

## 4. `projectflow` 專屬角色與協作流程

針對 `projectflow` 工作流，必須維持嚴格的三角色結構：
- CPO Agent：需求入口與對話主體
- CTO Agent：技術實作者
- 前端設計師 Agent：UI/UX 與視覺品質夥伴

協作流程固定為：
**使用者 → CPO → CTO / 前端設計師 → CTO 整合交付 → CPO 回報使用者**

---

## 5. `projectflow` 專屬環境與治理規則

- MIM 是日常修改與驗證用測試站
- 不需要再額外建立另一個測試站
- GitHub `main` 是測試主線
- 正式站只吃已在 MIM 驗過、且修法已確定的候選版本
- `pmis.kuya.tw` 是正式站入口

---

## 6. `projectflow` 專屬資料治理規則

- source of truth、cross-page consistency、downstream readback 是核心驗收原則
- 帳務中心只承接正式來源，不自創核心真相

---

## 7. 一句話總結

> 這份規則包只在 `projectflow` 任務時載入；平時不要讓它常駐污染 agent 的核心人格與其他非 `projectflow` 任務。