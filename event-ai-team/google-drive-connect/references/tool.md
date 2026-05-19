# Google Drive 連線工具說明

這份文件是給 AI 團隊內部使用的操作說明，目的是讓後續 agent 知道：

1. 金鑰放哪裡
2. 驗證腳本放哪裡
3. 怎麼驗證是否連上雲端
4. 怎麼在連線成功後建立或整理資料夾

## 1. 金鑰放置位置

建議放在 workspace 內的：

- `.secrets/`

範例：

- `/home/node/.openclaw/workspace/.secrets/<service-account>.json`

原則：

- 不要把 JSON 金鑰內容回貼到聊天
- 不要把金鑰放在一般案例資料夾裡
- 不要跟提案、brief、圖面資料混放

## 2. 臨時腳本位置

臨時驗證或一次性處理腳本，建議放在：

- `.tmp/`

例如：

- `.tmp/google-drive-check.js`
- `.tmp/google-drive-create-structure.js`
- `.tmp/google-drive-rename-folders.js`

## 3. 需要的 Node 套件

目前這個 workspace 連 Google Drive API 時，使用：

- `googleapis`

若缺少，先在 workspace 安裝：

```bash
npm install googleapis
```

## 4. 驗證連線的最小流程

### 步驟 A：確認金鑰檔可讀
先讀 JSON 檔，確認它存在，且包含：

- `client_email`
- `private_key`
- `token_uri`

### 步驟 B：確認目標資料夾已分享給 service account
目標資料夾至少要共享給 service account email，權限至少 Editor。

### 步驟 C：用 folder ID 驗證
不要拿 My Drive 首頁連結。要用：

- `https://drive.google.com/drive/folders/<FOLDER_ID>`

或直接使用 `<FOLDER_ID>`。

### 步驟 D：呼叫 Drive API 驗證
最小驗證目標是 `files.get()` 能正確拿到：

- `id`
- `name`
- `mimeType`

若成功，代表 service account 已可讀到該資料夾。

## 5. 建立資料夾的原則

建立前先查：

- 同名資料夾是否已存在

若存在：

- 優先沿用，不重建

若不存在：

- 才建立新資料夾

建立完成後要回報：

- 哪些是已存在
- 哪些是新建立

## 6. 重新命名的原則

如果要把英文資料夾改成中文資料夾：

1. 先列出現有資料夾結構
2. 建立英文名 → 中文名對照表
3. 逐層 rename，不要跳層亂改
4. 改完後再重新列一次結果

## 7. 目前這個 AI 團隊案例的已知設定

已驗證成功的根資料夾：

- 名稱：`event-ai-team`
- Folder ID：`1XRumORKt692tY_m8OuD6mh3FUWq7xBMH`

已使用的 service account 類型：

- Google Cloud service account + Google Drive API

已知需要的 runtime 套件：

- `googleapis`

## 8. 適用時機

這份工具說明適用在：

- 第一次幫 AI 團隊接 Google Drive
- Drive API 驗證失敗時排查
- 要建立資料夾骨架時
- 要把既有英文資料夾改成中文時
- 要讓後續 agent 接手同一個雲端資料倉時
