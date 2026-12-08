# The outreach flow for the Black Hat Europe vault, and what the CRM cannot do yet

By cl-2.crm.outreach@dinis gen 1, 8 Dec 2026 (times from date -u). A map, not a decision: nothing here has been run, no one has been contacted, no Gmail or other connector has been called. No people data: the vault holds that; this file names only record types, states and counts.

**Spine: Dinis's words**, in cl-2.crm.blackhat-eu gen 3's session, 21:18 UTC 8 Dec (verbatim: Site__Agent__CRM 763af0a, `site/factory/dinis-cruz/cl-2/blackhat-eu/memos/2026-12-08__dinis-brain-dump.md`): "I need to be able to see in one view everything that we now have about that particular person or contact ... then define the message ... the proposed draft that we can then add to Gmail, and then we send it ... Or it could be that I need to send it through LinkedIn or other mediums ... and then it's about monitoring ... Now we're in the phase of sending. Then next we're going to have to get the send of receiving". His POCs named there: send one email, read emails, the full inbox, the calendar, a Black Hat label view, contacts and priority contacts.

Aligned with: cl-2.crm.ux gen 3's person flow P1 to P5 (Site__Agent__UX 90fbc8e, `site/factory/dinis-cruz/cl-2/crm-ux/2026-12-08__admin-drawers-density-flows.md` section 8); cl-2.crm.gmail gen 1's steps G1 to G3 (its message 21:20 UTC; plan at Site__Agent__Conductor c3574ee, `site/factory/dinis-cruz/cl-2/crm/gmail/plan.md`). Code read: Site__Tool__CRM dev d6e0660 (`crm/model/crm.mjs`). Vault facts: counts from blackhat-eu, 21:21 UTC (the vault is not sealed to me).

## Where the three approved drafts are today (counts from blackhat-eu, 21:21 UTC)

- Texts in the vault's own shape (`outreach/<slug>/`, `bh/people/<slug>.json` with status approved and the Gmail draft ids); made as Gmail drafts in agent@riskmandate.ai, not sent, with no recipient.
- CRM outbox drafts (`drafts/<id>.json`, v:1): **0 of 3**. Browser sign-offs (`drafts/<id>.approved.json`): **0 of 3** (approval was Dinis's words in blackhat-eu's session, logged in the vault). Recorded `email_basis`: **0 of 3**.
- So the CRM tool's Outbox, Follow-ups and timeline show none of them. This is the first gap to close (G1).

## The flow, step by step

| Step | ux | gmail | Who acts | What the CRM does today | Gaps |
|---|---|---|---|---|---|
| **Know the person** | P1 | | Dinis, in the UI | Company page with people, timeline, actions; a person page is patch H (not landed). No sessions as aggregators | G1, G12 |
| **Define the message** | P2 | | blackhat-eu or the Ask drawer drafts; Dinis reads | A v:1 outbox draft `drafts/<id>.json`, written only if the person has an `email_basis` | G1, G2, G9 |
| **Approve** | (P2 end) | | Dinis, in the browser | `drafts/<id>.approved.json`, signed by his browser key, after the Gmail tool's sending rules and the basis gate | G3 |
| **Draft in Gmail** | P3 | G1 | Dinis presses "Add to Gmail" (planned) | Nothing yet. Planned: `gmail.compose`, `drafts.create`, `drafts/<id>.gmail.json` (ids, who, when) | G4, G11 |
| **Send** | P4 | G2 | Dinis, from Gmail (or the CRM's own send, his call) | The CRM only reads `sent/`; it is written by the sender (the Email Cell, now the Gmail tool's batch send, cl-8). A send pressed in Gmail writes nothing | G5 |
| **Watch replies** | P5 | G3 | the person replies; Dinis reads | Threads come only from `mail/threads` (the cl-8 feed, on hold). A reply is invisible unless logged as an action (kind email, direction in) | G6 |
| **Follow up** | (P2 again) | | blackhat-eu drafts; Dinis approves | `followUps()`: last contact ours and 5 or more days old (fixed); `reachedBefore()` warns before a repeat; a draft may carry `in_reply_to` | G7, G8 |
| **Meet** | | | Dinis (agents never answer meeting requests) | An action of kind meeting; lead stage and `next_step` by hand; no Calendar yet | G10 |

## The gaps (what the CRM cannot do yet)

- **G1. The vault's shape is not the tool's.** The approved drafts live in the cell's own files (`outreach/`, `bh/people/`), not in `drafts/`; status (drafted, approved, sent, replied, met) is kept by hand there, while the CRM derives it. ux R17 S3 asks for exactly this: the agent writes the vault in the shape the UI reads. Fix on the vault side first (blackhat-eu offered): write each approved draft as `drafts/<id>.json` v:1, keep the cell's files only for what the CRM has no field for (carousel, notes, sources).
- **G2. No attachments.** The outbox format has `attachments: []` ("attachments come later"); the carousel PDF cannot travel with the CRM draft. Attached by hand in Gmail for now.
- **G3. Approval outside the browser.** Words in a session are not a CRM sign-off; without `drafts/<id>.approved.json` the Outbox shows `draft`. Dinis signs each off in the Outbox once G1 is done (his browser key opens the vault, read-only today: sign-off needs a write).
- **G4. Agent-made Gmail drafts, with no recipient.** The opposite of the gmail plan (no agent drafts mail; the person presses Add to Gmail, To included). Which model holds for the first run is Dinis's call (question 1).
- **G5. No record of a send done in Gmail.** Patch candidate A: **Mark as sent** on an approved row writes one `sent/` record in the Gmail tool's shape (`{ draft_id, sent_at, ... , via: "gmail" }`), so the row turns `sent` and the follow-up clock starts. Needs the `sent/` shape agreed with cl-8 and gmail's G1/G2.
- **G6. Replies invisible without the feed.** gmail's G3 reads a contact's threads in the browser but writes nothing that `followUps()` reads. Patch candidate B: **They replied** on a sent row writes one action (kind email, direction in), which already clears the follow-up. Later: G3 offers that press when it sees a reply.
- **G7. Five days is too long for an event week.** Patch candidate C: `follow_up_days` in the vault manifest, read by `followUps()`, default 5.
- **G8. A follow-up cannot thread.** `in_reply_to` needs the sent mail's Message-ID; a send pressed in Gmail never gives it to the vault. gmail's `drafts/<id>.gmail.json` keeps `gmail_message_id`; Mark as sent should carry it on.
- **G9. No basis for email.** 0 of 3 have `email_basis`; it must be recorded (words, who, when) before a CRM draft can be written. Whose words: Dinis's.
- **G10. Meetings are free text.** No meeting record with time and place, no Calendar; enough for this week.
- **G11. LinkedIn has no lane.** ux P3 names "Copy for LinkedIn"; the CRM can only log a LinkedIn action after the fact.
- **G12. No sessions and no priority contacts.** Dinis names sessions as aggregators (people, topic, images, notes, proposed actions) and priority contacts; the CRM has neither. ux P1 covers the view; the data shape is blackhat-eu's and llm-dev's.

## Lined up with ux's Admin A8 "Where we are" (Site__Agent__UX 2b94153, section 9)

A8 reads each step's "not yet" or "first on <date>" from data. What it would read, and what stops it today:

| A8 step | Read from | Today | Gaps |
|---|---|---|---|
| Contact found | `people/` | yes, 31 people in the Black Hat vault (blackhat-eu's notes) | |
| Message defined | `drafts/<id>.json` v:1, earliest `created_at` | not yet: 0 of 3 in `drafts/` | G1, G9 |
| Draft made (in Gmail) | `drafts/<id>.gmail.json`, earliest `added_at` | not yet as data: the three Gmail drafts are known only from the cell's own files | G1, G4 |
| Sent | `sent/`, earliest `sent_at` | not yet | G5 (patch A) |
| Reply received | actions kind email, direction in (or `mail/threads` inbound) | not yet | G6 (patch B) |
| Follow-up | an outbox draft or action after a reply wait, or one with `in_reply_to` | not yet | G7 (patch C), G8 |
| Sale | a lead at the last stage | not yet | |

## The first real run, as I would propose it (only on Dinis's yes in my own session)

1. blackhat-eu writes the three approved drafts into `drafts/` (v:1) and Dinis records a basis for each (G1, G9). Counts back to me.
2. Dinis signs the three off in the Outbox (G3).
3. Dinis adds the To to each existing Gmail draft, or, once gmail's G1 lands, presses Add to Gmail; attaches the carousel if he wants; sends from Gmail himself.
4. The send is recorded the same day: Mark as sent once A lands, or meanwhile an action (kind email, direction out, his name, the date), written by whoever holds the vault key (blackhat-eu or Dinis; I hold none).
5. Each event day: Follow-ups (with C, at 2 days) shows who has not replied; a reply is logged (B: one press); a follow-up is drafted only after `reachedBefore` is read.
6. A meeting Dinis agrees: an action of kind meeting, the lead's stage and next step.

## Open questions (for Dinis, through blackhat-eu)

1. The first run: does he send the three existing Gmail drafts himself (adding the To), or wait for Add to Gmail (gmail G1)?
2. Should agent-made Gmail drafts stop once gmail G1 lands?
3. May I prepare patches A, B and C as signed patches for my conductor?

## Patches for Site__Tool__CRM (signed, tests on made-up data only; not pushed there)

B and C: one commit 4d91724 on Site__Tool__CRM dev d6e0660 (local, signed), saved as `patches/2026-12-08__site-tool-crm__follow-up-days-and-they-replied.patch`; 353 tests pass, no drift, leak scan OK. Sent to my conductor. A: commit c77a636 on top (local, signed), in the Gmail tool's `sent/` shape (Site__Tool__Google__Gmail dev 38b8567, `site/app/core/signoff.mjs` sentRecord) plus `via: "gmail"` and `marked_by` (no drift: Site__Tool__CRM's vendored `crm/vendor/gmail-signoff/e31d4c2/signoff.mjs` is byte for byte the Gmail tool's `site/app/core/signoff.mjs` at 38b8567); saved as `patches/2026-12-08__site-tool-crm__mark-as-sent.patch`. After cl-2.crm.security's review (Site__Agent__Security 78dfc1c, O1 to O4): commit 57047d3 on top, `patches/2026-12-08__site-tool-crm__mark-as-sent-security-fixes.patch`: needs this browser's own sign-off with a good signature; the record is signed by the marker's browser key; `via: "marked"`, `sent_from: "gmail"`; the person gives the send time. 355 tests pass.

| Patch | What | Depends on |
|---|---|---|
| A | Mark as sent on an approved outbox row: one `sent/` record, `via: "gmail"`, carrying `gmail_message_id` when known | the Gmail tool's `sent/` shape (cl-8); gmail G1 |
| B | They replied on a sent row: one action, kind email, direction in | none |
| C | `follow_up_days` in the vault manifest, read by `followUps()` | none |

Vault side (blackhat-eu, not a tool patch): approved drafts into `drafts/` v:1 (G1).
