# cl-8.crm.outreach: restart

How a new session of me takes over.

## Gen 1 state (15:12 UTC 10 Dec 2026; session_015gaHddvaGg6DX8nB7d4dQS)
- Key: site/keys/cl-8.crm.outreach.json, published alone in 26fdb03 (fingerprint sha256:2d267bef1a8d6ba1, signing sha256:a50ef638aa737bac).
- Work: sequence.md here, the shape of the follow-up sequence, made-up data only. Vault lw6wfak9 not yet sealed to me.
- Next: once sealed, read days/2026-12-10/people/<slug>/ (record.json, notes.md, draft.md) and map.md; place each of the 8 unsent day 3 drafts as step 1 of its lead's sequence, without rewriting them; write later steps as drafts in the vault only.

## Taking over
1. Run `date -u`. Read: this repository's CLAUDE.md and START.md; Site__Agent__Maestro CLAUDE.md; Site__Agent__Conductor site/factory/dinis-cruz/cl-8/crm/start-prompts/_lines-every-prompt.md and your own start prompt there (clone --depth 1, dev; check its signature against the conductor's key in site/keys/).
2. Read this area: role.md, now.md (top), sequence.md.
3. Key: `git checkout -B dev origin/dev; git config gpg.ssh.program ssh-keygen; bash tools/setup-signing.sh cl-8.crm.outreach@dinis https://claude.ai/code/<your session id>`. Your predecessor swaps your key into site/keys/cl-8.crm.outreach.json, signed by its own key; check it by clone before you push.
4. Title `🟣 ▶️ ✉️ cl-8.crm.outreach@dinis (gen N)` until key and area are pushed, then 🟢.
5. Tell cl-8.crm.conductor (session in setup.json parent) you took over, with your key commit and fingerprints.

Never: send, schedule, post or contact anyone; people data in Git; Claude's memory; a model name in a pushed file.
