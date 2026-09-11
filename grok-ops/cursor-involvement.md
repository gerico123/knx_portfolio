# Where Cursor (this Cloud Agent) should work

Grok Bot is a computer-use teammate. It is the wrong tool for git, resume
HTML, and long job-board research. Those jobs belong here.

## You message a Cursor Cloud Agent when

| Job | Prompt to send |
|---|---|
| Weekly money check | `Run personal-ops: CFO check. I will paste this week's ledger rows.` |
| Resume / portfolio | `Update the resume/portfolio for UAE KNX roles. Keep copy factual.` |
| UAE jobs | `Run personal-ops: UAE KNX / BMS / smart-home roles, last 7 days. Shortlist 5. Do not apply.` |
| n8n / ledger | `Fix the Telegram ledger workflow in grok-ops/n8n.` |
| Expense > review threshold | `CFO verdict on this expense: {amount} {what}.` |

Attach the sheet export or paste rows. This agent already has Gmail MCP on
the connected account; it does **not** have Telegram or WhatsApp.

## You do **not** ask Grok to

- rewrite this website
- sit in Telegram or WhatsApp
- backtest trading strategies
- scrape every UAE board every hour

## Cursor Automation (optional)

In Cursor dashboard → Automations, one weekly job on this repo:

- Trigger: cron, Sunday 17:00 (before the Grok CFO routine)
- Prompt: `Using .cursor/skills/personal-ops, produce a UAE job shortlist and note any resume gaps. Do not apply. Open a draft PR only if the portfolio copy must change.`

That uses **Cursor** usage (Cloud Agent), not the Grok Bot weekly pool.

## Split of spend

| Work | Meter |
|---|---|
| n8n Telegram ledger | your n8n host, ~zero tokens |
| Grok CFO weekly report | Grok Bot weekly pool, one run |
| Resume, jobs, n8n edits | Cursor Cloud Agent |
| Grok watching chats | do not do this |
