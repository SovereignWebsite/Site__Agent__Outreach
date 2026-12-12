# cl-8.crm.outreach: restart

How a new session of me takes over.

## Gen 1 state (15:12 UTC 10 Dec 2026; session_015gaHddvaGg6DX8nB7d4dQS)
- Key: site/keys/cl-8.crm.outreach.json, published alone in 26fdb03 (fingerprint sha256:2d267bef1a8d6ba1, signing sha256:a50ef638aa737bac).
- Work: sequence.md here (shape plus day 3 counts). Vault lw6wfak9 sealed to me read only (Site__Agent__Conductor bc35ec4).
- Day 3 done as a plan: per-lead sequences written (scratchpad out/day3-sequences.md, for the vault via cl-8.crm.blackhat-eu; never Git). Next: the route into the vault, Dinis's answers, then materials briefs and day 1 and day 2 leads.

## Compaction and recycle
- No new generation before 600k tokens (get_session used_tokens), as long as compaction has not happened (Dinis, 11 Dec 10:44:10Z, event fcfe734a; Site__Agent__Maestro CLAUDE.md e2afb83, relayed by conductor gen 8). Was 380k. At 600k: ♻️ in my title, hand-over at the top of this file, tell my conductor, which starts my successor. If Dinis is actively working in my session: compact rather than recycle.
- The SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh at the root) is kept by infra (8761e53); I never edit it.
- Reload by hand after a compaction (or if the hook did not run): 1. `date -u`. 2. Read this file's top block, now.md (top), setup.json, role.md, sequence.md. 3. get_session: context_usage and autocompact_state. 4. Record the compaction in now.md (time, tokens before and after). 5. Check git signing is set in this clone (`git config --local --get user.signingkey`); if not, run tools/setup-signing.sh again. 6. Never use Claude's memory tools.

## Taking over
1. Run `date -u`. Read: this repository's CLAUDE.md and START.md; Site__Agent__Maestro CLAUDE.md; Site__Agent__Conductor site/factory/dinis-cruz/cl-8/crm/start-prompts/_lines-every-prompt.md and your own start prompt there (clone --depth 1, dev; check its signature against the conductor's key in site/keys/).
2. Read this area: role.md, now.md (top), sequence.md.
3. Key: `git checkout -B dev origin/dev; git config gpg.ssh.program ssh-keygen; bash tools/setup-signing.sh cl-8.crm.outreach@dinis https://claude.ai/code/<your session id>`. Your predecessor swaps your key into site/keys/cl-8.crm.outreach.json, signed by its own key; check it by clone before you push.
4. Title `🟣 ▶️ ✉️ cl-8.crm.outreach@dinis (gen N)` until key and area are pushed, then 🟢.
5. Tell cl-8.crm.conductor (session in setup.json parent) you took over, with your key commit and fingerprints.

Never: send, schedule, post or contact anyone; people data in Git; Claude's memory; a model name in a pushed file.
