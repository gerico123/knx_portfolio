# n8n: Telegram bill ledger

Replace the Grok "Telegram spending" Bot with a real Telegram bot. This runs
all day and does not touch Grok usage.

## What you send

In a private chat with **your** bot (BotFather token):

| You send | n8n writes |
|---|---|
| `1500 продукты пятерочка` | amount 1500, category/note = rest of text |
| `/spent 1500 taxi` | same |
| `deal: KNX villa 2 weeks Dubai` | source=`deal`, amount 0, notes = text |
| photo then reply `2300 еда` | receipt file + amount on the next message |

Do not ask Grok to sit in Telegram.

## Google Sheet

Create a sheet named `ledger` with the columns in `../sheet-schema.md`.
Share it with the Google account connected to n8n.

## n8n nodes

1. **Telegram Trigger** — message updates, your chat id only (ignore groups).
2. **IF** — `message.text` exists.
3. **Code** — parse amount (first number) and the remainder as notes.
   If text starts with `deal:` or `#deal`, category = `deal`.
4. **Google Sheets** — Append row.
5. **Telegram** — reply `logged: {amount} {notes}`.
6. Photo branch: download file, store `file_id` in `receipt_url`, reply
   `amount and category?` then wait for the next text (n8n wait or a
   static `pending_photo` cell).

Import [`telegram-bills-workflow.json`](telegram-bills-workflow.json) and
attach your Telegram + Google credentials. Restrict to your user id.

## WhatsApp

Do not put Grok on WhatsApp Web.

Options, cheapest first:

1. Forward the bill or deal to the Telegram bot.
2. Email it to yourself with subject `LEDGER` and let weekly CFO/Gmail read it.
3. Later: WhatsApp Business Cloud API → same n8n sheet (only if 1–2 are too
   clumsy).

## Security

- Bot token lives in n8n credentials, not in git, not in a Grok description.
- Allowlist your Telegram `from.id`.
- The sheet is the source of truth. Grok and Cursor only read it.
