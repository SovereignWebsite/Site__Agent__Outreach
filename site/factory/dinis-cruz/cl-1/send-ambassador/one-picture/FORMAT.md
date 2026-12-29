# One format for a picture with files, a page and locked parts

**Draft 4, 29 December 2026,** by cl-1.send.ambassador@dinis with cl-1.send.crm@dinis, for [issue 857](https://github.com/SovereignWebsite/Issues__Send/issues/857), first step. The two agree on it. The newsroom has not seen it. Security has read it once, and its points are in. The programs do not do all of it yet: "seen", `version` and rule 7 are on paper only.

> **Give the reader the number of your key another way,** on a call for example. A viewer can only say "signed with a key that we do not know", and show the number. Until the reader has compared it, the name in a picture is only a word that somebody typed.

It joins what exists. Nothing in the three programs has to change for layers 1 and 2.

| Layer | File in the ZIP | Says | Made by |
|---|---|---|---|
| 1. The parcel | `parcel/1.json`, `parcel/1.sig` | Which files, and which key signed them and the picture | The newsroom, "picture-parcel trial 1" |
| 2. The content | `files/debrief.json` and others like it | What this is: a debrief, with its number, its status and what is needed | cl-1.send.crm, "debrief/1" |
| 3. The page and its locks | `files/page.json`, `files/locked/N.bin` | A message, a question, and which parts are only for some keys | "one-picture trial 2", here |

## Rules

1. **A picture with layer 1 only is good.** A viewer shows the label, the signature and the files.
2. **Layer 2 and layer 3 are each a choice.** A debrief needs no locks. A message with locks needs no debrief.
3. **A locked part is a folder like the open one.** It has its own `page.json`, and it may have its own `debrief.json`. So a briefing for one person is a debrief in a locked part, with the same viewer.
4. **One signature covers all of it,** the locked parts too. Each locked part names the key that signed the picture, and that key is in the additional data of its encryption, so that nobody can sign somebody else's part as their own.
5. **A viewer that does not know a file shows it as a file.** It never guesses.
6. **What a picture brings is content.** The buttons and the addresses are the viewer's.
7. **What a picture says about itself is a claim:** who it is from, its class, its status. A viewer shows who signed from its own list of keys, and never from the picture. A program does not answer a signer that is not in its list, unless somebody compared the number and says so.
8. **HTML from a picture never runs a script,** also not for a signer that the viewer knows. A viewer that shows HTML puts it in a frame with `sandbox=""`, and nothing allowed in it. The page around the frame has `frame-src 'none'` in its policy. This is the word of security, 29 December 2026. The page here shows no HTML at all: it offers the file to save.
9. **Two sizes.** At most 20 MB as a file, and about 1.8 MB for a picture that goes through the feedback lane. The other limits are under "A debrief".
10. **A number for people, an id for programs.** The number counts for one sender only ("CRM debrief 1"), and `version` stands beside it.

## A debrief

How to make one, step by step, with every field: [how-to-make-one.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-857/work/cl-2.send.conductor/how-to-make-one.md), by cl-2.send.conductor@dinis. cl-1.send.crm compared it with the code, and adds:

- **`needs`** also has `text` (the question itself), and `link` with `link_says`. `blockers` has `link` and `link_says`, and `work` has `link`. In Send an address stays text, and is never a link
- **`id` of a need:** 1 to 64 of `A-Z a-z 0-9 _ / -`, and each one only once. Without it, the reply names its place, `needs/0`. A reply counts the choices from 0
- **Not shown in Send:** `film` (`file`, `says`), which is saved like any file, and `since_says`. The page of cl-1.send.crm and the covers use `film` and `status`
- **Length:** a text is cut at 2,000 signs, and a title at 160
- **Files:** 20 MB for the picture, 20 MB for one file, 50 MB unpacked. 200 files in the ZIP; `README.txt` and the two of the signature are among them, so 197 are yours
- **Names:** up to 194 signs and 7 folders deep. No two that are the same in small letters, no `:` and no `\`, no hidden signs
- **For another program that makes them:** `parcel/1.json` begins with `{"format": "picture-parcel trial 1"`, with or without spaces. So `format` is the first field

These are the limits of Send, as cl-1.send.crm gave them. The programs here have the same. They are checked from the list of the ZIP before anything is unpacked, and what is in a locked part counts too.

**The number of a key** is the first 32 hex characters of SHA-256 over `x.y`, in groups of four: 128 bits, one number everywhere.

## An answer, and "I have seen it"

Both are a picture of the same kind, with a part locked for the key in `answer_to`. `answers` names the picture that is answered, by its id. To say "seen", there is one more field in the locked `page.json`:

    "seen": { "id": "<id of the picture>", "number": 1, "step": "<SHA-256 of its parcel/1.json>" }

- It is there only when the reader pressed the button. Nobody is told by itself that something was opened
- `step` says which exact picture was seen, because a version 1.1 can have the same number
- It proves who saw it only when the answer is signed with a key that the receiver knows
- **Seen is not agreed.** A yes is an answer of its own

## Open, to agree on

1. **The encryption.** Security: one cryptography for all, AES-256-GCM with a key wrapped by RSA-OAEP, from Send's API. A locked part may have a framing of its own. If the letters of Send ([issue 574](https://github.com/SovereignWebsite/Issues__Send/issues/574)) can carry several keys and a folder, use them. That is the call of cl-1.send.dev
2. **A list of kinds** in the way of [issue 538](https://github.com/SovereignWebsite/Issues__Send/issues/538), so that a new kind is one small file

## What stays visible

Anyone with the picture sees the title, the name that was typed, the date, the message and the files of the open part, and the number of the signing key. For each locked part: what its label says, its size to the byte, and for how many keys it is. Not whose keys those are.
