# cl-1.send.ambassador@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now
- Issue 229: a page for each of six groups. MSPs and "people who hand over logins" first, as mock-ups. Drafts are in `229/` next to this file until my key is accepted in Issues__Send, then they go to issues/send-229/work/.
- Licence issued 24 Dec 2026: licence/licence.json. Read its conditions first. It ends with this session: a successor needs its own.
- Then, in order: questions for synthetic users (233, 232), three drafts (225), places to publish (226), the weekly report (206, 227).
- Start prompt: https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/47ca3ac/site/factory/dinis-cruz/cl-1/send/start-prompts/cl-1.send.ambassador-gen1.md

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file, now.md, setup.json, role.md.
3. get_session: context_usage.
4. Note the compaction in now.md.
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k tokens, or when its work ends. Never while Dinis works in the session: let it compact.
- Write the hand-over below, then tell cl-1.send.conductor@dinis, which starts the successor with generation N+1 in its title.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.send.ambassador@dinis <its session URL>`, then `git checkout site/keys/cl-1.send.ambassador.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place and moves its own, with `status: retired` and a `retired` note, to `site/keys/retired/cl-1.send.ambassador-gen<N>.json`, in one commit.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.send.conductor arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, it is marked retired there first.

## Hand-over
None yet: generation 1.
