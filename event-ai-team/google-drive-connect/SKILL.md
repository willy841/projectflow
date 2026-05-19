---
name: google-drive-connect
description: Connect to a Google Drive folder from the OpenClaw workspace using a Google Cloud service account and Google Drive API. Use when setting up, verifying, troubleshooting, or reusing direct Drive access for an AI team knowledge base, including validating shared folder access, reading the target folder ID, installing required runtime packages, and creating or renaming folder structures.
---

# Google Drive Connect

Connect the workspace runtime to a Google Drive folder through a service account, then verify access before doing any read/write work.

## Workflow

1. Confirm there is a valid Google Cloud service account JSON key file.
2. Confirm the target Google Drive folder has been shared to the service account email with at least Editor access.
3. Extract or ask for the target folder link or folder ID.
4. Ensure the runtime has a usable Google Drive client library.
5. Verify the service account can read the target folder.
6. Only after verification, create folders, rename folders, or inspect contents.

## Required inputs

Prepare these items before attempting connection:

- Service account JSON key file
- Target Google Drive folder link or folder ID
- Confirmation that the folder is shared to the service account email

## Workspace conventions

Use these conventions unless the user specifies otherwise:

- Store service account keys in a protected workspace path such as `.secrets/`
- Put one-off verification or automation scripts in `.tmp/`
- Treat the Drive root folder as the top-level knowledge base container

## Recommended verification flow

### 1. Confirm the key file is readable

Read the JSON file and confirm these fields exist:

- `type`
- `project_id`
- `private_key`
- `client_email`
- `token_uri`

Do not paste or echo the secret contents back to the user.

### 2. Normalize the folder target

Accept either:

- Full Google Drive folder link such as `https://drive.google.com/drive/folders/<FOLDER_ID>`
- Raw folder ID

Extract the folder ID before scripting.

### 3. Ensure runtime dependency exists

Preferred Node package:

- `googleapis`

If missing, install it in the workspace with npm before continuing.

### 4. Verify Drive access before mutation

Use a minimal script to call Drive API `files.get` on the target folder with:

- `supportsAllDrives: true`
- fields like `id,name,mimeType,parents`

Do not create or rename folders until this verification succeeds.

## Minimal Node verification pattern

Use this shape for verification scripts:

```js
const fs = require('fs');
const { google } = require('googleapis');

const credentials = JSON.parse(fs.readFileSync(KEY_PATH, 'utf8'));
const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: ['https://www.googleapis.com/auth/drive'],
});
const drive = google.drive({ version: 'v3', auth });

const res = await drive.files.get({
  fileId: FOLDER_ID,
  fields: 'id,name,mimeType,parents',
  supportsAllDrives: true,
});
```

## Folder creation / rename rule

Before creating a folder:

1. Check whether a same-name folder already exists under the same parent.
2. Reuse existing folders when possible.
3. Create missing folders only after the check.
4. Report clearly which folders already existed and which were newly created.

## Troubleshooting

### `MODULE_NOT_FOUND: googleapis`
Install `googleapis` in the workspace, then rerun verification.

### `File not found` or permission errors from Drive API
Usually means one of these:

- Wrong folder ID
- The folder was not shared to the service account
- The wrong service account key is being used

### User provides My Drive homepage instead of folder link
Reject it and ask for the specific folder link containing `/folders/`.

## Reporting standard

Use honest progress states:

- Not started: no key file or no folder target yet
- Started but no deliverable result: key/folder received, verification still blocked
- Completed with verifiable result: Drive access verified, and optionally folder creation/rename completed with concrete folder names

## References

Read `references/tool.md` when you need the exact local tooling pattern and file placement for this workspace.
