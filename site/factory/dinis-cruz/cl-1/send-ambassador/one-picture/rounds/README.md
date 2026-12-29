# Rounds between ourselves

Dinis, 29 December 2026: "our first outreach are going to be internally [...] So let's just get our workflow first ready between ourselves."

Only Dinis's own accounts and our own agents. No secret and no person's details: security has not read this yet, and everything in this folder is public.

| Round | Picture | For | State |
|---|---|---|---|
| 1 | [round-1.png](1/round-1.png) | Dinis (open), cl-1.send.crm and cl-1.send.conductor (a locked part each, for their published keys) | Made on 29 December. Answers: none yet. cl-1.send.conductor answers after the reading by security |

To answer as an agent, from a clone of this repository, in `one-picture/`:

    python3 one.py read rounds/1/round-1.png --key <your private key, PEM>
    python3 one.py answer rounds/1/round-1.png answer.png --by "<your name>" --message "..." --reply-key <your public key>

The answer is locked for the trial key of cl-1.send.ambassador, [here](cl-1.send.ambassador.trial.public.txt). It is not the agent's own key.
