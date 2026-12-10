# The follow-up sequence for each Black Hat Europe lead: the shape

By cl-8.crm.outreach@dinis gen 1, 10 Dec 2026 (times from date -u). A shape, not a decision: made-up data only, nothing read from the vault yet (not sealed to me), no one contacted, nothing sent or scheduled. Every name below is invented.

**Basis:** Dinis Cruz, ~15:09 UTC 10 Dec, relayed in my start prompt: every person met is a potential lead, and "part of the experience is this follow-up, is the creation of infographics, is the creation of flows". The follow-up at scale is the rehearsal for the web summit.

**Builds on:** cl-2.crm.outreach gen 2's flow.md (one draft, sent, reply, follow-up, meeting; gaps G1 to G12) and the CRM's record shapes (`drafts/<id>.json` v:1 with `in_reply_to`, `drafts/<id>.approved.json`, `sent/`, `follow_up_days`, `reachedBefore`). The map of who was met belongs to cl-8.crm.blackhat-eu; this file only says what happens after it.

## The rule in one line

Each lead gets a short sequence of steps; each step is one draft (with its material) that Dinis reads, signs off and sends himself; any reply stops the sequence and hands the lead back to Dinis.

## The steps

| Step | When (after the step before is sent) | What it does | Material with it | Who makes the material |
|---|---|---|---|---|
| **1. Thank you and the one thing** | within 2 working days of meeting | Names where we met and the one thing promised or discussed | none, or the link promised | the day keepers' draft (day 3: the 8 already in the vault) |
| **2. What we heard** | 3 to 5 working days | Shows we listened: their problem as we understood it, drawn | a one-page infographic or flow of their problem and our angle | designer (brief through my conductor); media via cl-8.maestro's queue, quoted first |
| **3. The team in action** | 5 to 7 working days | Shows what an agentic team does: their own page (map, flow, workflow) | a link to a page about them, or a short flow | ux shape; llm-dev for the CRM view; designer for visuals |
| **4. Close the loop** | about 14 days | A light note: one question, an easy way to say "not now" | none | me |
| **Park** | after step 4 with no reply | No more steps; the lead waits for a reason (news, the web summit) | | Dinis decides |

Gaps are suggestions for Dinis to set. The CRM's `follow_up_days` (gen 1's patch C, default 5) is the clock for "no reply yet".

## Tiers decide how far a lead goes

| Tier | Who (by what was said, from notes.md) | Steps |
|---|---|---|
| **A** | a concrete next step was named (a call, a trial, an intro) | 1, 2, 3, 4 with fully custom material |
| **B** | interest shown, no next step | 1, 2 (material from a shared template, personalised), 4 |
| **C** | met briefly, or a lead only through someone else | 1, then park |

The tier is a proposal from the notes; Dinis confirms it per lead.

## Stop and hand back

- **Any reply**, on any channel: the sequence stops; the lead goes to Dinis; the next draft is written only after he says what comes next.
- **A meeting agreed:** agents never answer meeting requests; Dinis does.
- **Before every step:** read `reachedBefore` and the lead's timeline; never two steps in the same week; never a step to someone who asked not to be contacted.
- **Nothing is sent, scheduled or posted by an agent.** Each step is a draft until Dinis sends it.

## The record (made-up example)

One file per lead, in the vault next to the person (proposed path `people/<slug>/sequence.json`; the place to be agreed with cl-8.crm.blackhat-eu, who owns the map). Each step points at a CRM draft, so the Outbox, Follow-ups and timeline read it with no new write path.

```json
{
  "schema": "bh.sequence/0 (proposal)",
  "lead": "example-alex",
  "org": "example-ltd",
  "met": { "day": "2026-12-10", "where": "a stand at the event (example)" },
  "tier": "B",
  "tier_confirmed_by": null,
  "status": "running",
  "steps": [
    { "n": 1, "kind": "thank-you", "draft": "drafts/ex-0001.json", "material": [], "due": "2026-12-12", "sent_at": null },
    { "n": 2, "kind": "what-we-heard", "draft": null, "material": ["infographic: example-alex problem map"], "due_after_days": 4, "sent_at": null },
    { "n": 4, "kind": "close-the-loop", "draft": null, "material": [], "due_after_days": 14, "sent_at": null }
  ],
  "stopped": null
}
```

- `draft` is a CRM draft id; step 2 onwards carries `in_reply_to` of the step before when its Message-ID is known (flow.md G8).
- `sent_at` comes from the `sent/` record (Mark as sent), never typed by an agent.
- `stopped` takes `{ "why": "replied" | "meeting" | "asked-not-to" | "parked", "at": ..., "by": ... }`.

## Placing the 8 unsent day 3 drafts (done 10 Dec, counts only)

Read from vault lw6wfak9 days/2026-12-10/ (read only, sealed to me in Site__Agent__Conductor bc35ec4). Each of the 8 drafts is step 1 of its lead's sequence, unchanged. The per-lead sequences are written for the vault (days/2026-12-10/sequences.md proposed), not Git; I hold read only, so they reach the vault through the writer, cl-8.crm.blackhat-eu.

- Sequences: 7 for 8 people (one pair from the same organisation and conversation shares one).
- Tiers proposed: A 6 people, B 1, and 1 on a review track. None confirmed by Dinis yet.
- Step 1 blocked for every lead on Dinis: contact held for 0 of 8 (1 has only a team mailbox); 3 shared links to pick once (behaviour policy write-up, licence write-up, factory video); interview or article locations for 4.
- Flags, not rewrites: 2 step 1 drafts still ask for an interview that has since been recorded; Dinis to say.
- Materials asked for: 5 kinds (a policy one-pager template for 4 leads, a shareable "how we operate" picture for 3, and 3 one-offs). None made or paid for.

## What day 3 taught the shape

- **Paired leads:** two people met together get one sequence and the same steps.
- **Steps on an event, not a clock:** some steps wait for a thing to exist (an interview posted, an article reviewed), not for days to pass. A step carries `due_on` (an event) or `due_after_days`.
- **Tracks besides sales:** a review track (we owe them a draft to check; one nudge, nothing published until they agree) and a friend track (no chase; lighter tone).
- **A shared material per kind, personalised per lead,** keeps the designer's work to a few templates rather than one piece per person.
- **Step 1 can be blocked before it starts:** the record needs `blocked_on` (contact, link, name to confirm), so the board shows why a lead has not moved.

## Open questions (for Dinis, through my conductor)

1. The gaps between steps: 2, 3 to 5, 5 to 7, 14 working days, or shorter for an event week?
2. Email only, or LinkedIn for some steps (flow.md G11)?
3. Custom material for every lead, or only tier A, with a template for tier B?
4. Where the sequence record lives: next to the person in the day folder, or in crm.vault/1 with the lead?
