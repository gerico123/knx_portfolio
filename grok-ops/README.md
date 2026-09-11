# Personal ops: Grok Bots + n8n + Cursor

Eight always-on Grok Bots sharing one weekly usage pool burned ~50% of the
allowance in about eight hours. This folder is the replacement system.

## Why it burned quota

All Grok Bots on one Cursor account share:

- one weekly Grok Bot usage pool
- one cloud computer (browser sessions, files, logins)

Usage is **cost of model calls**, not number of messages. The expensive
patterns in the old roster:

| Old Bot | Why it was expensive |
|---|---|
| Telegram (bills) | Computer-use on Telegram Web, OCR on every photo |
| Telegram 2 (deals) | Reading chats continuously |
| WhatsApp | WhatsApp Web clicking (`grok-bot-cua`) |
| Trader | Strategy loops with no finish line; fights the CFO rule |
| Emails | Browsing Gmail instead of the Gmail plugin |
| Hound | Open-ended UAE job search |
| Resume | Rewriting copy instead of editing this repo |
| CFO as "head" | Always-on orchestrator that wakes other Bots |

Cursor staff: an hourly routine or a busy chat listener can use a **week of
usage in a day**. Long threads re-sent on every routine run cause single-run
spikes.

## Target architecture

```text
CAPTURE (cheap, 24/7, no Grok)
  Telegram Bot API  ──n8n──►  Google Sheet (ledger)
  WhatsApp / deals  ──forward to Telegram or Gmail label──►  same sheet / label

WEEKLY BRAIN (Grok, 1 Bot, 1 routine)
  CFO  ──reads the sheet──►  one report, then STOP

ON DEMAND (Cursor Cloud Agent — this repo)
  Resume / portfolio  ──edit knx_portfolio──►  PR
  UAE jobs            ──search + shortlist──►  comment or file
  Email exceptions    ──Gmail plugin──►  only if asked
```

Three layers. Grok does not watch Telegram. Cursor does not click WhatsApp.
n8n does not invent financial advice.

## Keep / kill

| Bot | Action |
|---|---|
| CFO | Keep. Replace description with `bots/CFO.md`. One weekday routine. |
| Telegram bills | Delete Grok Bot. Replace with n8n (`n8n/telegram-bills.md`). |
| Telegram deals | Delete Grok Bot. Forward a message to the bills bot with `#deal`. |
| WhatsApp | Delete Grok Bot. Forward to Telegram or a Gmail label. |
| Emails | Delete Grok Bot. CFO uses Gmail plugin once a week, or Cursor on demand. |
| Hound | Delete Grok Bot. Ask a Cursor Cloud Agent weekly (see skill). |
| Resume | Delete Grok Bot. Ask Cursor to edit this portfolio repo. |
| Trader | Delete. CFO already treats trading/crypto as gambling. |

Paste-ready Grok profiles: [`bots/`](bots/).
Sheet columns: [`sheet-schema.md`](sheet-schema.md).
How Cursor stays in the loop: [`cursor-involvement.md`](cursor-involvement.md).

## Do this in Grok Bot today (15 minutes)

1. Pause every routine on every Bot.
2. Settings → On-demand: off, or monthly limit `$0`, until this roster is live.
3. Delete or Hide the seven non-CFO Bots.
4. Edit CFO → paste `bots/CFO.md` (fill the placeholders privately; do not put
   salary/debts in this git repo).
5. Start a **new** CFO conversation (old thread is billed every run).
6. Add **one** routine: weekdays or weekly, not hourly. Instruction is in
   `bots/CFO.md`.
7. Connect **Gmail plugin** to CFO. Do not sign the Bot into Telegram Web or
   WhatsApp Web.
8. Build the n8n Telegram ledger before you ask CFO to "track every bill".

## Reliability rules

- One owner per job. No Bot-to-Bot chat unless you `@` a name.
- Plugins before browser. Browser is `grok-bot-cua`.
- Skill first, routine second. Test run spends usage.
- New conversation after a long thread.
- Consequential sends, payments, applications: approval only.
- If a source is down, report failure. Do not guess from memory.
