---
name: personal-ops
description: Weekly personal ops for Abidat — CFO check from a pasted ledger, UAE KNX job shortlist, resume/portfolio edits in this repo. Use when the user asks for CFO, savings, expenses, UAE jobs, resume, Telegram ledger, or Grok Bot roster help.
---

# Personal ops

Grok Bots are not the default tool. Follow `grok-ops/README.md`.

## Money (CFO check)

1. Do not invent balances. Use the Bot description numbers the user pastes, plus ledger rows, plus Gmail if they ask.
2. Output:
   - ON TRACK or OFF TRACK vs actual monthly savings
   - months to emergency / exit / safety at the actual rate
   - Approved/Rejected for any expense they flag
   - one action this week
3. Trading and crypto: one line, gambling not investing, then continue with the real target (income, not markets).
4. Never commit salary, debts, or account numbers to git. Keep that in the Grok CFO description or a private sheet.

## UAE work

1. Search KNX, BMS, smart home, ETS, DALI, iRidium, building automation roles in UAE (Dubai, Abu Dhabi, Sharjah).
2. Shortlist at most 5. For each: title, company, location, why it fits, link, gap vs the portfolio.
3. Do not apply, do not email recruiters unless the user says to send a draft.
4. If the portfolio copy is the blocker, edit `client/src/components/portfolio/` and open a PR. Do not invent certifications.

## Resume / portfolio

This repo is the resume surface. Edit the existing sections. Do not add a Grok Bot that rewrites copy in a chat.

## Telegram / WhatsApp / email watching

- Telegram bills: n8n workflow in `grok-ops/n8n/`. Do not recommend a Grok Bot on Telegram Web.
- WhatsApp: forward into Telegram or Gmail. No WhatsApp Web computer-use.
- Email: Gmail plugin or this agent's Gmail MCP, scoped to invoices/jobs, not a 24/7 Grok Emails Bot.

## If usage is high again

Pause Grok routines. Count Bots. Kill anything that reads chats or trades. Leave one CFO weekly routine.
