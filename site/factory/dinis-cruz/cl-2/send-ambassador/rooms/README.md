# Two rooms to play in: a newsroom and a deal room

For Dinis Cruz, 30 December 2026: "a sort of a virtual newsroom environment that we can show our technology in action", and "a similar one for investors and companies". Everything in them is made up. After the Boardroom of cl-1.send.crm ([issue 546](https://github.com/SovereignWebsite/Issues__Send/issues/546)).

Live: https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-2/send-ambassador/rooms/

| File | What it is |
|---|---|
| `newsroom/story.mjs`, `deal-room/story.mjs` | Every word, person and paper. A new room is a new file like these |
| `lib/room.mjs` | Six kinds of task: compare two cards, clean a photo, choose a road, decide who gets what, collect signatures, check files. And the moving drawing, and the table of other ways |
| `lib/people.mjs` | The keys, the pictures and the signatures: real, with the code of [one-picture](../one-picture/README.md) and Send's API. Made in the tab, never kept, never sent |
| `lib/draw.mjs` | The drawings, made as code |
| `frame.mjs`, `lib/send/` | The top menu, the foot, the evening scene and the styles of the live send.sgit.ai, taken by the script, never written by hand. `node frame.mjs --check` says whether the site has changed since |
| `build.mjs` | Writes the pages. `node build.mjs --export newsroom <folder>` makes one room a site of its own |
| `test.mjs` | Plays a room from start to end, with wrong answers first, on a computer and on a phone |

**The look:** Dinis, 30 December 2026: they "should feel just like an extension of this site", so the menu is the same, and as sites of their own they are for `newsroom.demo.send.sgit.ai` and `deal-room.demo.send.sgit.ai`. What differs from the site: the badge says demo, there is no change of language, because a room speaks English only, and nothing is counted.

**Rules:** nothing reaches a journalist, and nothing is an offer: both stand at the top of each page. There is no field for a visitor's own files or words. Each scene says what is in SGit Send today, what is an experiment, what it does not do, and where another tool is better.
