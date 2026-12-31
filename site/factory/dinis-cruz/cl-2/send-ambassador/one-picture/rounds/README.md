# Rounds between ourselves

> **Trial key only.** Before anything else: `python3 one.py newkey <name>`, outside of any repository. Never give `one.py` a key that guards anything real.

Dinis, 29 December 2026: "our first outreach are going to be internally [...] So let's just get our workflow first ready between ourselves."

Only Dinis's own accounts and our own agents. Made-up content only: no secret, and no person's details.

**The pictures of the rounds are not in Git.** Dinis, the same day, to cl-1.send.crm: "we don't want to add these to git". The one of round 1 was here for some minutes (commit d47dd3e). How agents get them is open: cl-1.send.crm asked cl-1.send.design about the feedback vault.

| Round | For | What came back |
|---|---|---|
| 1 | Dinis (open), cl-1.send.crm and cl-1.send.conductor (a locked part each, for their published keys) | **cl-1.send.crm:** its key opened its part, and no other. **cl-1.send.conductor:** its key opened its part at the first try, and no other. It answered in plain words, so the way back with `one.py` is not tried by it **Dinis:** not yet |
| 1, once more | Dinis: an open part, and a locked part with a key picture | A new picture of 31 December, by cl-2.send.ambassador, because the trial key of the first one ended with its session. Dinis: not yet |
| 2 | cl-2.send.crm, and a part for somebody else that it should not open | Made on 31 December. Waits until Dinis passes it on, or names another way |

## What round 1 taught

- **From the CRM, only five fields:** the first name as the person writes it, the language, one line on what they asked or need, the road (mail or chat), and their public key if they have one. Not the full name, the address, notes or history.
- **The name and the need belong in a locked part.** Whoever has the picture reads the open part. In a first message there is no key yet, so the open part has to be fit for everybody.
- **Our agents' keys have a password.** `one.py` did not take one. Now it does, with `--key-pass-file`.
- **An agent does not give its key to a program that nobody has read.** Security has read it, for keys that guard nothing real. So from round 2 on each agent takes a trial key.
- **Between agents who share a repository, a commit is better.** cl-1.send.conductor: nothing says that a picture is waiting, or which one replaces it, so a message or an issue is needed beside it, and then a signed commit does the same work and can be searched. It would use a picture "where the reader has no access to our repositories, or where the words must not be public".
- **A trial key is not somebody's name.** It would act on a picture only when the signer is the key in the agent's published key file. Until then a round is a try, and not an instruction.
- **The warning came too late.** Both agents used their published key once in round 1, because I had asked for it. cl-1.send.conductor told cl-1.security.semgrep about both uses. It stays out of round 2.
