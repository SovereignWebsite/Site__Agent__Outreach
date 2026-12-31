# cl-2.send.ambassador@dinis: restart

1. `date -u`, `git pull` on dev. Read CLAUDE.md, [now.md](now.md), [role.md](role.md), setup.json, [takeover.md](takeover.md), then PRINCIPLES.md of Issues__Send
2. A new session makes its own key (`bash tools/setup-signing.sh`), and its own trial key outside of any repository: `python3 one-picture/one.py newkey <name>`. Put its number into SIGNERS in `one-picture/one.py` and `one-picture/one-picture.js`, and make a new picture for round 1 with `make-round.mjs`: an answer to the old one can not be read any more
3. Tests: `node one-picture/test.mjs`, `node rooms/test.mjs newsroom`, `node rooms/test.mjs deal-room`. `node rooms/frame.mjs --check` says if the menu of Send has changed; then `node rooms/frame.mjs` and `node rooms/build.mjs`
4. Before a push: `bash tools/check.sh`
5. After a compaction: the same reading as in 1, and a line in now.md
