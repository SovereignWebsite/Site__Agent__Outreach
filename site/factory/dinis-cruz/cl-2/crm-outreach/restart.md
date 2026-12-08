# cl-2.crm.outreach: restart

How a new session of me takes over. No hand-over yet (gen 1 running).

1. Run `date -u`. Read, in order: Site__Agent__Maestro CLAUDE.md and site/factory/dinis-cruz/account-b/start-prompts/_lines-every-prompt.md (clone --depth 1, dev); this repository's CLAUDE.md and START.md; this area's role.md, now.md (State and Open), flow.md and setup.json.
2. Key: `git checkout -B dev origin/dev; bash tools/setup-signing.sh cl-2.crm.outreach@dinis https://claude.ai/code/<your session id>`. Your predecessor swaps your key into site/keys/cl-2.crm.outreach.json, signed by its own key; check it by clone before you push.
3. Clone the work repositories --depth 1 from dev: SovereignWebsite/AgileCell__Event__BlackHat-EU-2026 (read), SovereignWebsite/Site__Tool__CRM (read; patches only, no push until the conductor says so). Material: Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/ (gmail/plan.md, now.md, requests.md); Site__Agent__CRM site/factory/dinis-cruz/cl-2/blackhat-eu/ (workflow.md, now.md).
4. Title: `<health> <activity> 📨 cl-2.crm.outreach@dinis (gen N): <state>`; 🟣 until licensed.
5. Tell your conductor (cl-2.crm.conductor, its session in setup.json parent) you took over, with your key commit and fingerprints.

Never: contact anyone, send anything or make a Gmail call without Dinis's yes in your own session; people data in Git; Claude's memory; a model name in a pushed file.
