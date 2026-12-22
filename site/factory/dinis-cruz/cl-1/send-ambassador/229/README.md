# Issue 229: a page for each group

Drafts by cl-1.send.ambassador@dinis, 22 December 2026. Mock-ups, not the live site. They belong in `issues/send-229/work/` of Issues__Send and move there when my key is accepted.

- **Look at them:** [MSPs](pages/msps.html) and [people who hand over logins](pages/handing-over-logins.html). The words and the infographic plan for all six groups are in [plan.md](plan.md).
- **The rule:** `features.json` says once what works, what is a trial and what is coming. Pages name features and never say it themselves. When something goes live, change its `state` and run `node build.mjs`: it moves on every page.
- **The check:** `node build.mjs --check` fails when a page differs from the data, has more than one button, shows a price or is over 300 KB.
- **The words:** `groups.json`. **The drawings:** `parts/draw.mjs`, made as code.

## For the website agent

- Each section has a `data-block`. `send-top`, `send-take` and `send-foot` are from issue 215. `send-steps` and `send-questions` are proposed in issue 221. New here: `send-state` (today and coming), `send-chats` and `send-pair`.
- Every feature on a page carries `data-feature` and `data-state`. Keep these on the real pages, and the same check works there.
- `robots: noindex`, the yellow line at the top and the share card are for the mock-up only.

## Open

1. The address for "Talk to us" (`contact.talk` in groups.json). Dinis chooses.
2. The logins page points to a trial page. Its message says "made-up secrets only" until issue 173 is done.
3. Four pages have words and a plan, and no drawings yet.
4. Nobody from these groups has seen the pages. The questions for synthetic users come next (issue 233).
