# Ledger sheet

Spreadsheet name: `personal-ledger`  
Tab name: `ledger`

| Column | Example | Rules |
|---|---|---|
| date | 2026-09-11 | ISO date |
| source | telegram / deal / gmail / manual | where the row came from |
| merchant | Pyaterochka | optional |
| amount_rub | 1500 | 0 for deals with no money yet |
| category | food / transport / loan / deal | short |
| notes | free text | keep one line |
| receipt_url | Telegram file_id or Drive link | optional |
| status | logged / pending / reviewed | CFO marks reviewed |

First row is headers. n8n appends. CFO and Cursor only read.

Optional second tab `balances` (manual, weekly):

| Column | Meaning |
|---|---|
| week_start | Monday date |
| cash_rub | savings account + cash |
| gold_rub | mark-to-market, not EF |
| loan_remaining_rub | apartment loan |
| notes | one line |
