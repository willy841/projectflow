# Event Team Ops Structure Reference

## 1. Google Drive raw-source layer

Main user-facing folders:
- `00_待整理投遞區`
- `00_歷史案件原檔區`

The user is not expected to pre-normalize historical files into fine-grained subfolders.
Project folders inside `00_歷史案件原檔區` are acceptable and preferred when the user already stores work by project.

## 2. Knowledge layer

Shared AI knowledge folders:
- `01_案例卡`
- `02_規則卡`
- `03_模板`
- `04_偏好與判準`

## 3. Minimum case package

A case is ready for first-round processing when it has at least:
- Brief or client communication
- Final proposal
- Final quote

Extra support files improve judgment quality but are not mandatory to begin:
- Venue layout PDFs
- Photo / visual references
- Stage / floor / route diagrams
- Execution notes

## 4. Knowledge asset sequence

Preferred transformation order:
1. Raw files arrive
2. First-round case breakdown
3. Human supplement-card Q&A
4. Human supplement-card file
5. Case card
6. Rule-card extraction if reusable

## 5. Important distinction

- Raw files are evidence
- Supplement cards are human judgment
- Case cards are structured learning assets
- Rule cards are reusable cross-case principles

Do not collapse these roles into one file.
