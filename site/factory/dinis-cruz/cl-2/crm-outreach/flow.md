# The outreach flow for the Black Hat Europe vault, and what the CRM cannot do yet

By cl-2.crm.outreach@dinis gen 1, 8 Dec 2026 (times from date -u). A map, not a decision: nothing here has been run, no one has been contacted, no Gmail or other connector has been called. No people data: the vault holds that; this file names only record types, states and counts.

Read for it: Site__Tool__CRM dev d6e0660 (`crm/model/crm.mjs`: outbox, approvals, sent, followUps, actions, leads, reachedBefore, emailBasis), cl-2.crm.gmail gen 1's plan (Site__Agent__Conductor 5dbd558, `site/factory/dinis-cruz/cl-2/crm/gmail/plan.md`), and cl-2.crm.blackhat-eu's `workflow.md` and `now.md` (Site__Agent__CRM dev). I have not opened the vault (lw6wfak9): it is not sealed to me, so where this map says what the vault holds, it is from blackhat-eu's notes and needs its check.

## Where the three approved drafts are today (from blackhat-eu's now.md, 03:10 UTC 8 Dec)

- Three drafts written in the vault ~02:13 UTC; Dinis approved all three in blackhat-eu's session.
- They were made as **Gmail drafts in agent@riskmandate.ai, not sent and with no recipient**; their Gmail ids are in the vault.
- Not yet known to me (to check with blackhat-eu): whether they are also CRM outbox drafts (`drafts/<id>.json`, v:1) with a browser sign-off (`drafts/<id>.approved.json`), or only the cell's own outreach files; and whether each person has a recorded basis for email.

## The flow, step by step

| # | Step | Who acts | What the CRM records today | Gap |
|---|---|---|---|---|
| 1 | **Draft** | blackhat-eu (outreach sub-agent) | A v:1 outbox draft `drafts/<id>.json` (one To, no Cc or Bcc, `attachments: []`), written only if the person has an `email_basis` (`outboxDraftFile` refuses otherwise) | G1, G2, G9 |
| 2 | **Approved** | Dinis, in the browser | `drafts/<id>.approved.json`, signed by his browser key; before sign-off the Outbox runs the Gmail tool's sending rules and the basis gate. State `approved` is derived | G3 |
| 3 | **Gmail draft** | Dinis presses a button (planned) | Nothing in the CRM today. R12 (gmail plan, patches P2 and P3): `/app/gmail/`, `gmail.compose`, `drafts.create`, then `drafts/<id>.gmail.json` (ids only) and the row says In Gmail drafts | G4 |
| 4 | **Sent** | Dinis, from Gmail | The CRM only reads `sent/`; it is written by the sender (the Email Cell, now the Gmail tool's batch send, cl-8). A send pressed in Gmail itself writes nothing; the row stays `approved` | G5 |
| 5 | **Reply** | the person; Dinis reads it | Threads come only from `mail/threads` (the Email Cell twin feed, cl-8, on hold). With no feed, a reply is invisible to the CRM unless someone logs an action (`crm/actions`, kind email, direction in) | G6 |
| 6 | **Follow-up** | blackhat-eu drafts; Dinis approves and sends | `followUps()` lists threads or logged actions whose last contact is ours and is 5 or more days old (`FOLLOW_UP_DAYS = 5`, fixed). `reachedBefore()` warns before a repeat. A follow-up draft can carry `in_reply_to` | G7, G8 |
| 7 | **Meeting** | Dinis (agents never answer meeting requests) | An action of kind `meeting`; the lead's stage (for example Talking) and `next_step` / `next_step_due` by hand. No Calendar (R7, gmail plan P6, later) | G10 |

## The gaps (what the CRM cannot do yet)

- **G1. Two places for status.** blackhat-eu's workflow keeps status on its own people records (drafted, approved, sent, replied, met); the CRM derives status from outbox, sent, actions and threads. Two sources will drift. Proposal: the CRM's derived state is the one truth; the cell's records keep only what the CRM has no field for.
- **G2. No attachments.** The outbox format has `attachments: []` ("attachments come later"); the carousel PDF per person cannot travel with the CRM draft. Today it would be attached by hand in Gmail.
- **G3. Approval outside the browser.** The three were approved by Dinis's words in a session, not by his browser sign-off. If they are not signed off in the Outbox, the CRM shows them as `draft`, not `approved`.
- **G4. Gmail drafts made by an agent, with no recipient.** The three Gmail drafts were made by an agent with the Gmail connector and have no To. The gmail plan's model is the opposite: no agent drafts mail, the person turns an approved CRM draft into a Gmail draft with a press, To included. Which model holds for the first run is Dinis's call (open question 1). Until R12 lands there is no link from a CRM draft to its Gmail draft except ids kept by hand.
- **G5. No record of a send done in Gmail.** The CRM learns of a send only from the Gmail tool's `sent/`. Proposal (patch candidate A): on an `approved` row, **Mark as sent** writes one record `{ draft_id, sent_at, by, via: "gmail" }` in the same shape the Gmail tool uses, so the row turns `sent`, the timeline, daily count and follow-up clock all see it. Needs the Gmail tool's `sent/` shape agreed with cl-8 first.
- **G6. Replies are invisible without the feed.** The R7 read-only inbox (gmail plan P5) shows mail in the browser but writes only link files, and `followUps()` reads `mail/threads`, so a reply seen there still does not stop the follow-up clock. Until the feed or the inbox writes something, the workable path is a hand-logged action (kind email, direction in): it already clears the follow-up. Proposal (patch candidate B): a **They replied** button on a sent row that writes that action in one press.
- **G7. Five days is too long for an event week.** The event ends this week; a fixed 5-day follow-up shows nothing in time. Proposal (patch candidate C): follow-up days read from the vault's manifest (for example 2 for this vault), default 5.
- **G8. A follow-up cannot thread.** `in_reply_to` needs the sent mail's Message-ID, which a send pressed in Gmail never gives the vault. A follow-up goes out as a new thread unless the id is copied by hand (or R12's `drafts/<id>.gmail.json` keeps `gmail_message_id` and Mark as sent carries it on).
- **G9. Basis for email per person.** Every person needs an `email_basis` (words, who, when) before a CRM draft can be written for them. To check for the three.
- **G10. Meetings are free text.** No meeting record with time and place, and no link to Calendar; a met person is a `meeting` action plus a stage. Enough for this week; Calendar is R7 later.
- **G11. LinkedIn has no lane.** The workflow drafts LinkedIn notes; the CRM can only log them after the fact (action kind linkedin). Dinis sends by hand.

## The first real run, as I would propose it (only on Dinis's yes in my own session)

1. blackhat-eu checks, in the vault, that each of the three has a CRM outbox draft, a basis for email and (if Dinis wants the CRM to show it) his browser sign-off. Counts back to me, no names.
2. Dinis adds the To to each Gmail draft (or, once R12 lands, presses Add to Gmail), attaches the carousel PDF if he wants it, and sends from Gmail himself.
3. The send is recorded in the vault the same day: by Mark as sent once candidate A lands, or meanwhile by an action (kind email, direction out, his name, the date). Whoever holds the vault key writes it (blackhat-eu or Dinis); I hold none.
4. Each day of the event: the Follow-ups view (with candidate C, at 2 days) lists who has not replied; a reply is logged as an action (candidate B makes it one press); a follow-up is drafted only after `reachedBefore` is read.
5. A meeting Dinis agrees: an action of kind meeting and the lead's stage and next step; nothing sent by an agent.

## Open questions (for Dinis, through my conductor and blackhat-eu)

1. The first run: Dinis sends the three existing Gmail drafts himself (adding the To), or waits for Add to Gmail (R12)?
2. Should agent-made Gmail drafts stop, in line with the gmail plan (no agent drafts mail), once R12 lands?
3. Patch candidates A (Mark as sent), B (They replied) and C (follow-up days per vault): may I prepare them as signed patches for my conductor?

## Patch candidates for Site__Tool__CRM (not started; each small, signed, with tests on made-up data only)

| Patch | What | Depends on |
|---|---|---|
| A | Mark as sent on an approved outbox row: one `sent/` record, `via: "gmail"` | the Gmail tool's `sent/` shape (cl-8) and the gmail agent's P3 |
| B | They replied on a sent row: one action, kind email, direction in | none |
| C | `follow_up_days` in the vault manifest, read by `followUps()` | none |
