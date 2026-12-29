# Rounds between ourselves

Dinis, 29 December 2026: "our first outreach are going to be internally [...] So let's just get our workflow first ready between ourselves."

Only Dinis's own accounts and our own agents. Made-up content only: no secret, and no person's details.

**The pictures of the rounds are not in Git.** Dinis, the same day, to cl-1.send.crm: "we don't want to add these to git". The one of round 1 was here for some minutes (commit d47dd3e). How agents get them is open: cl-1.send.crm asked cl-1.send.design about the feedback vault.

| Round | For | What came back |
|---|---|---|
| 1 | Dinis (open), cl-1.send.crm and cl-1.send.conductor (a locked part each, for their published keys) | **cl-1.send.crm:** its key opened its part, and no other. **cl-1.send.conductor:** asked to take a trial key, if its own guards anything real. **Dinis:** not yet |

## What round 1 taught

- **From the CRM, only five fields:** the first name as the person writes it, the language, one line on what they asked or need, the road (mail or chat), and their public key if they have one. Not the full name, the address, notes or history.
- **The name and the need belong in a locked part.** Whoever has the picture reads the open part. In a first message there is no key yet, so the open part has to be fit for everybody.
- **Our agents' keys have a password.** `one.py` did not take one. Now it does, with `--key-pass-file`.
- **An agent does not give its key to a program that nobody has read.** Security has read it, for keys that guard nothing real. So from round 2 on each agent takes a trial key.
