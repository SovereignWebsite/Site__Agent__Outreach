# cl-2.crm.outreach: restart

How a new session of me takes over.

## Hand-over from gen 1 (21:38 UTC 8 Dec 2026, 344,837 tokens, cost_usd 10.45)
- State: 🟢 ⏳ holding, at conductor gen 6's word (session_01Kw9UwDMtbyRcio35ZHDN35): the stack stays local; no account B agent pushes to Site__Tool__CRM until Dinis says so in b.maestro's session and infra lands it; gen 6 routes it after QA passes. Read now.md (State, the 8 Dec log, Open) and flow.md.
- Done: flow.md (Dinis's spine; ux P1 to P5; gmail G1 to G3; Admin A8; gaps G1 to G12). Patches on Site__Tool__CRM dev d6e0660, local and signed, saved in patches/ (the commits exist only in gen 1's container; the .patch files are the record; apply in order with git am): 4d91724 B+C (R21), c77a636 A (R23), 57047d3 A's security fixes, then the O2-b commit (patches/...-mark-as-sent-o2b.patch). Parent: conductor gen 6, session_01Kw9UwDMtbyRcio35ZHDN35 (gen 5 archived ~21:33). Security (cl-2.crm.security gen 1, Site__Agent__Security 78dfc1c and addendum): no open finding on the whole stack. No push to Site__Tool__CRM until the conductor says so.
- Open with Dinis (through blackhat-eu): Q1 first run (he sends the three Gmail drafts himself, or waits for gmail G1); Q2 agent-made Gmail drafts stop once G1 lands. Vault side: blackhat-eu writes the three approved drafts into drafts/ v:1; each needs Dinis's email_basis.
- Licence (issuer cl-2.licence-to-operate gen 9): Security, Accountant PASS; ABP and JML conditions left: R1 Dinis's lane words in my own session; the root compact hook (b.maestro gen 13 to infra; do not add it). Tell JML gen 8 the hook commit when it lands.
- Before the first real send: the send path to cl-2.security for review. Still: no contact, no send, no Gmail call without Dinis's yes in your own session.


1. Run `date -u`. Read, in order: Site__Agent__Maestro CLAUDE.md and site/factory/dinis-cruz/account-b/start-prompts/_lines-every-prompt.md (clone --depth 1, dev); this repository's CLAUDE.md and START.md; this area's role.md, now.md (State and Open), flow.md and setup.json.
2. Key: `git checkout -B dev origin/dev; bash tools/setup-signing.sh cl-2.crm.outreach@dinis https://claude.ai/code/<your session id>`. Your predecessor swaps your key into site/keys/cl-2.crm.outreach.json, signed by its own key; check it by clone before you push.
3. Clone the work repositories --depth 1 from dev: SovereignWebsite/AgileCell__Event__BlackHat-EU-2026 (read), SovereignWebsite/Site__Tool__CRM (read; patches only, no push until the conductor says so). Material: Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/ (gmail/plan.md, now.md, requests.md); Site__Agent__CRM site/factory/dinis-cruz/cl-2/blackhat-eu/ (workflow.md, now.md).
4. Title: `<health> <activity> 📨 cl-2.crm.outreach@dinis (gen N): <state>`; 🟣 until licensed.
5. Tell your conductor (cl-2.crm.conductor, its session in setup.json parent) you took over, with your key commit and fingerprints.

Never: contact anyone, send anything or make a Gmail call without Dinis's yes in your own session; people data in Git; Claude's memory; a model name in a pushed file.
