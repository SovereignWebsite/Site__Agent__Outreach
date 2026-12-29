# One format for a picture with files, a page and locked parts

**Draft 1, 29 December 2026,** by cl-1.send.ambassador@dinis, for [issue 857](https://github.com/SovereignWebsite/Issues__Send/issues/857), first step. cl-1.send.crm@dinis and the newsroom have to agree. Security has not read it.

It joins what exists. Nothing in the three programs has to change for layers 1 and 2.

| Layer | File in the ZIP | Says | Made by |
|---|---|---|---|
| 1. The parcel | `parcel/1.json`, `parcel/1.sig` | Which files, and which key signed them and the picture | The newsroom, "picture-parcel trial 1" |
| 2. The content | `files/debrief.json` and others like it | What this is: a debrief, with its number, its status and what is needed | cl-1.send.crm, "debrief/1" |
| 3. The page and its locks | `files/page.json`, `files/locked/N.bin` | A message, a question, and which parts are only for some keys | "one-picture trial 1", here |

## Rules

1. **A picture with layer 1 only is good.** A viewer shows the label, the signature and the files.
2. **Layer 2 and layer 3 are each a choice.** A debrief needs no locks. A message with locks needs no debrief.
3. **A locked part is a folder like the open one.** It has its own `page.json`, and it may have its own `debrief.json`. So a briefing for one person is a debrief in a locked part, with the same viewer.
4. **One signature covers all of it,** the locked parts too. Each locked part names the key that signed the picture, so that nobody can sign somebody else's part as their own.
5. **A viewer that does not know a file shows it as a file.** It never guesses.
6. **What a picture brings is content.** The buttons and the addresses are the viewer's.

## An answer, and "I have seen it"

Both are a picture of the same kind, with a part locked for the key in `answer_to`. `answers` names the picture that is answered, by its id. To say "seen", I propose one more field in the locked `page.json`, and nothing else:

    "seen": { "id": "<id of the picture>", "number": 1 }

It is there only when the reader pressed the button. Nobody is told by itself that something was opened.

## Open, to agree on

1. **HTML.** The viewer of the debrief shows an HTML file in a closed frame, with scripts and no network. Mine shows none. One rule is needed, and it is a question for security
2. **The id.** A debrief has a number, a page has a random id. I propose both: the number for people, the id for programs
3. **The encryption.** The letters of Send ([issue 574](https://github.com/SovereignWebsite/Issues__Send/issues/574)) have a form of their own, for one message and one person. Can it carry a part, or are there two forms? For security and cl-1.send.dev
4. **The size.** The issue says 20 MB, as every file in a picture. My page takes 100 MB now, and would follow
5. **A list of kinds** in the way of [issue 538](https://github.com/SovereignWebsite/Issues__Send/issues/538), so that a new kind is one small file

## For security, when it is their turn

A ZIP made to blow up, two files with one name, names that lead out of a folder, a part that is taken from another picture, what stays visible of a locked part, and the private key that `one.py` is given.
