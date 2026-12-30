# Two rooms to play in: a newsroom and a deal room

For Dinis Cruz, 30 December 2026: "a sort of a virtual newsroom environment that we can show our technology in action", and "a similar one for investors and companies". Everything in them is made up. After the Boardroom of cl-1.send.crm ([issue 546](https://github.com/SovereignWebsite/Issues__Send/issues/546)).

Live: https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send-ambassador/rooms/

| File | What it is |
|---|---|
| `newsroom/story.mjs`, `deal-room/story.mjs` | Every word, person and paper. A new room is a new file like these |
| `lib/room.mjs` | Six kinds of task: compare two cards, clean a photo, choose a road, decide who gets what, collect signatures, check files. And the moving drawing, and the table of other ways |
| `lib/people.mjs` | The keys, the pictures and the signatures: real, with the code of [one-picture](../one-picture/README.md) and Send's API. Made in the tab, never kept, never sent |
| `lib/draw.mjs` | The drawings, made as code |
| `build.mjs` | Writes the pages. `node build.mjs --export newsroom <folder>` makes one room a site of its own |
| `test.mjs` | Plays a room from start to end, with wrong answers first, on a computer and on a phone |

**Rules:** nothing reaches a journalist, and nothing is an offer: both stand at the top of each page. There is no field for a visitor's own files or words. Each scene says what is in SGit Send today, what is an experiment, what it does not do, and where another tool is better.
