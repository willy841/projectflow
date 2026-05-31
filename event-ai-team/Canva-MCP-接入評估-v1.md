# Canva MCP 接入評估 v1

## 1. 目的
評估 Canva Model Context Protocol（MCP）是否適合接入目前 AI 團隊的 proposal 工作流程，尤其是 AM 與第九步半自動化。

這份評估的重點不是泛談 Canva 很方便，
而是回答：
- Canva MCP 能做什麼
- 在我們現行流程裡應接在哪裡
- 能取代哪些人工步驟
- 哪些最後一哩仍需人工
- 最小可落地目標是什麼

---

## 2. 已查證到的 Canva MCP 能力
根據 Canva MCP 官方文件，Canva MCP 可提供的核心能力包括：

1. **Design generation**
- `generate-design`
- `generate-design-structured`
- `create-design-from-candidate`

2. **Design discovery / retrieval**
- `search-designs`
- `get-design`
- `get-design-pages`
- `get-design-content`
- `get-design-thumbnail`

3. **Design editing**
- `start-editing-transaction`
- `perform-editing-operations`
- `commit-editing-transaction`
- `cancel-editing-transaction`

4. **Asset and folder management**
- `upload-asset-from-url`
- `create-folder`
- `list-folder-items`
- `search-folders`
- `move-item-to-folder`

5. **Export**
- `export-design`

6. **Comments / collaboration**
- `comment-on-design`
- `reply-to-comment`
- `list-comments`
- `list-replies`

7. **Resize**
- `resize-design`（Pro 以上）

---

## 3. 這代表它在我們流程裡能做什麼
### 3.1 最直接可接的位置
Canva MCP 最適合接在：
# Step 8（AM 回填 proposal 頁面）
與
# Step 9A（AI / 系統先做初版排版骨架）

也就是：
- AI 已經知道哪頁是什麼頁型
- 已經知道 title / subtitle / main message
- 已經知道要放哪張圖
- 已經知道這頁是主頁還是支援頁

這時 Canva MCP 很適合幫我們：
- 建立頁面
- 放入圖文內容
- 形成初版 deck skeleton

---

### 3.2 它能幫 AM 從哪裡進化到哪裡
目前 AM 多半停在：
- 頁次規劃
- 頁面意圖
- 頁型定義
- 文字與視覺配置建議

若接入 Canva MCP，AM 可進化到：
- 真正建立 proposal 頁面
- 套頁型模板
- 插入標題 / 副標 / 主句
- 插入圖片
- 形成初版 deck

這表示 AM 才真正有機會接手 page-level 產出，而不是只停在規劃層。

---

## 4. 它可替代哪些現在的人工作業
### 可替代 / 可大幅減少的部分
1. 建立空白簡報或新設計
2. 按頁型建立頁面骨架
3. 把已定好的標題 / 副標 / 主句塞入指定欄位
4. 把已選定圖片放入對應頁面
5. 根據固定頁型模板生成第一版 page skeleton
6. 匯出簡報版本（如 PDF / PPTX / PNG）
7. 在設計中加 comment 做協作

---

## 5. 它不能取代哪些最後一哩
### 不能完全取代的部分
1. 最終視覺判斷
- 哪張圖裁近或裁遠
- 留白是否足夠
- 主體是否夠有氣勢

2. 最終提案感 / 商業感判斷
- 頁面看起來像不像真的 proposal
- 字與圖之間最後的高階平衡

3. 最終素材篩選
- 某張圖 technically 可用，但夠不夠有面子

4. 最終對客輸出前的人工收尾
- 細節微調
- 高完成度 polish

所以 Canva MCP 的正確定位不是：
# 全自動做完 proposal
而是：
# 把第九步前半段真正工具化。

---

## 6. 與現行第九步半自動化方案的對應
我們前面已定義：

### Step 9A：AI / 系統先做初版排版骨架
Canva MCP 很適合落在這裡，執行：
- 套頁型模板
- 放入 title / subtitle / main message
- 放入 image
- 生成初版 deck skeleton

### Step 9B：人類做最後視覺收尾
這一段仍然保留人工：
- 裁圖
- 留白
- 視覺平衡
- proposal 感最後收尾
- 最終輸出前確認

結論：
# Canva MCP 與我們現行流程是相容的，而且正好補第九步的缺口。

---

## 7. 最小可落地目標（MVP）
第一版不要追求全功能，
先追求最小可落地目標：

### MVP 目標
1. 根據 `page_type` 建立對應頁面
2. 放入 `page_title` / `page_subtitle` / `page_main_message`
3. 放入 `image_path` 對應圖片
4. 依 `image_placement` 套初版圖文版位
5. 生成一份初版 deck skeleton
6. 可匯出 PDF / PPTX 給人類做最後收尾

這樣就已經能把第九步從空白頁，提升成有骨架的工作流。

---

## 8. 接入前提
若要接入 Canva MCP，至少需要：
1. 使用者個別 Canva 帳號認證
2. 可用的 MCP client / agent 環境
3. 第一批固定頁型模板庫
4. AM / ART 先穩定輸出頁面欄位資料，例如：
- `page_type`
- `page_title`
- `page_subtitle`
- `page_main_message`
- `image_path`
- `image_role`
- `image_placement`
- `copy_density`

若這些前提沒準備好，Canva MCP 很容易只是把混亂送進 Canva。

---

## 9. 現階段建議
### 現在最合理的做法
1. 先建立 Canva 第一批頁型模板庫
2. 再定義 AM / ART 要吐的頁面欄位 JSON / 結構
3. 最後才接 Canva MCP 去做 Step 9A

不要反過來先接工具再想流程。

---

## 10. 結論
Canva MCP 是一條合理而且比 editor automation 更正式的路線。

它最適合幫我們落地的，不是全自動 proposal，
而是：
# AM 在第九步前半段的半自動化
也就是：
- 建頁
- 套模板
- 放字
- 放圖
- 生成初版 deck skeleton

---

## 11. 一句話總結
Canva MCP 對我們最有價值的地方，不是替代整個排版工作，
而是把：
# 第九步前半段（頁型骨架、圖文 placement、初版 deck 生成）
正式工具化，讓 AM 真正能從規劃走到頁面產出。