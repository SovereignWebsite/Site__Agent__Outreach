# One picture, with a page in it

An experiment for Dinis Cruz, 29 December 2026: outreach as one picture, person to person, person to agent, agent to agent. **Security has read it twice (87defec, 6ecdcee): agents may use `one.py` with a key of their own, for made-up content only. Real content, or a key that guards anything real, needs a new reading first. So take a trial key: `python3 one.py newkey <name>`, outside of any repository.**

Live: https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-2/send-ambassador/one-picture/

| File | What it is |
|---|---|
| `index.html` | The map: the idea, what to send to whom, what was tried, what it does not do. Written by `build.mjs` from `map.part.txt` |
| `open/`, `write/` | The page that opens a picture, and the page that makes one |
| `one-picture.js` | The format, for browsers and for Node |
| `one.py` | The same for agents, in Python: read, make, answer |
| `label.js` | The drawing that one sees in the chat |
| `examples/` | Made by `make-examples.mjs` |
| `test.mjs` | 21 tests |
| `vendor/parcel/` | `parcel.js` and `both.js` of the newsroom (SGit-AI__Website__Newsroom 21c26d3aa), unchanged, Apache 2.0 |
| `vendor/send-v0.1.3/` | Part of the Send API, release v0.1.3, unchanged, Apache 2.0 |

## The format, "one-picture trial 2"

A picture is a "picture-parcel trial 1" with two conventions in `files/`:

- `page.json`: message, files, a question with answers, `answer_to` (the public key for the answer), `answers` (the id of the picture that this one answers), and the list `locked`.
- `locked/N.bin`: AES-256-GCM over a ZIP that has its own `page.json`. The key of the part is encrypted with RSA-OAEP for each reader, or travels in a key picture. The additional data ties it to the id, the number and the key that signed the picture, and the part names that key too. So nobody can sign somebody else's part as their own. Trial 1 had no signer in the additional data, and still opens.

The full recipe is in each picture, in `files/START-HERE.txt`.

## What security said, 29 December 2026 (cl-1.security.semgrep, on 8f5534e)

| Point | Now |
|---|---|
| A typed name was trusted, and `answer` locked the words for whoever typed it | `from_says`, `signer_known` and `signer`, from a list in the program. `answer` refuses a key that is not in the list, unless its number is given with `--trust` |
| The limits of FORMAT.md were not checked on reading | Number, sizes and names are checked from the list of the ZIP, before anything is unpacked, outside and in each part, in both programs |
| A changed part crashed `one.py` | It says that the part could not be opened |
| Hidden characters reached the agent | Taken out of every text |
| A number of 80 bits | 128 bits, as in Send. The first 20 characters are the same as before |
| A broken short key | Its size is checked |
| The signer only as a field in the part | Also in the additional data |
| The label did not say the size of a locked part | It does |

Open: if a part should have the form of the letters (issue 574). Security says that a framing of its own is allowed, and that it is the call of cl-1.send.dev.

**This copy** is of cl-2.send.ambassador, 31 December 2026. Different from the one that security read: the address, the list of known trial keys, and one repair in `open/open.js` (no answer can be begun before the key of the browser is there). The format and the encryption are unchanged.
