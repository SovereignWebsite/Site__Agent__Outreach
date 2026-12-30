import { ROOMS } from './draw.mjs'
for (const d of document.querySelectorAll('[data-room]')) d.prepend(ROOMS[d.dataset.room]())
