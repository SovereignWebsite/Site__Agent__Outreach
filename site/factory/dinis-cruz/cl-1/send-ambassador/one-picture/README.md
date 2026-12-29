# One picture, with a page in it

An experiment for Dinis Cruz, 29 December 2026: outreach as one picture, person to person, person to agent, agent to agent. **No security review. Made-up content only.**

Live: https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send-ambassador/one-picture/

| File | What it is |
|---|---|
| `index.html` | The map: the idea, what to send to whom, what was tried, what it does not do. Written by `build.mjs` from `map.part.txt` |
| `open/`, `write/` | The page that opens a picture, and the page that makes one |
| `one-picture.js` | The format, for browsers and for Node |
| `one.py` | The same for agents, in Python: read, make, answer |
| `label.js` | The drawing that one sees in the chat |
| `examples/` | Made by `make-examples.mjs` |
| `test.mjs` | 14 tests |
| `vendor/parcel/` | `parcel.js` and `both.js` of the newsroom (SGit-AI__Website__Newsroom 21c26d3aa), unchanged, Apache 2.0 |
| `vendor/send-v0.1.3/` | Part of the Send API, release v0.1.3, unchanged, Apache 2.0 |

## The format, "one-picture trial 1"

A picture is a "picture-parcel trial 1" with two conventions in `files/`:

- `page.json`: message, files, a question with answers, `answer_to` (the public key for the answer), `answers` (the id of the picture that this one answers), and the list `locked`.
- `locked/N.bin`: AES-256-GCM over a ZIP that has its own `page.json`. The key of the part is encrypted with RSA-OAEP for each reader, or travels in a key picture. The additional data ties it to the id and the number. The part names the key that signed the picture, so that nobody can sign somebody else's part as their own.

The full recipe is in each picture, in `files/START-HERE.txt`.

## For security to read

1. The scheme above. It uses the functions of Send's API. It is not the form of the letters (issue 574), which carry one message for one person: here are several parts, and several readers for one part.
2. What stays visible: how many parts, their sizes, for how many keys, and the words of the label.
3. The page shows words and pictures only. No HTML, no SVG and no link from a picture.
