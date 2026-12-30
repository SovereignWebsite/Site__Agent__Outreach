// build.mjs: writes the pages of the rooms. node build.mjs [--check]
// node build.mjs --export newsroom <folder>: one room as a site of its own, with everything that it needs in it
import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url)), HOME = 'https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send-ambassador/rooms/', CARD = 'https://outreach.agents.sovereignweb.site/assets/share/card-1200x630.jpg'
const ROOMS = {
  newsroom: { title: 'The newsroom demo: a tip, a source and a signed article', about: 'A made-up newsroom to play in: receive a tip, answer a source, share papers between desks, sign an article and check it. A demo of SGit Send. Nothing here reaches a journalist.', h1: 'The newsroom', lead: 'Six scenes, from a tip to a reader. How does a source send papers? How do two desks share them? And how do you know that a journalist wrote this?', warn: '<b>This is a demo. Nothing here reaches a journalist.</b> The town, the newspaper, the people and the story are made up. If you have a real tip, use what the newspaper of your choice offers on its own website.' },
  'deal-room': { title: 'The deal room demo: a company, its investors and a term sheet', about: 'A made-up company and its investors: who sees which paper, which term sheet is the right one, and who said yes. A demo of SGit Send. No real company, no offer, nothing to buy.', h1: 'The deal room', lead: 'Six scenes, from the first card to the money. Who sees the numbers? Which version 3 is the right one? And has the bank account really changed?', warn: '<b>This is a demo. There is no real company, no real offer, and nothing to buy.</b> Everybody and every number is made up. It is not advice on law or money.' },
}
const m = (k, v, a = 'property') => `<meta ${a}="${k}" content="${v}">`
export const page = ({ title, about, url, css, card = CARD, cls = '', body, script }) => `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob: data:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>${title}</title>
${[m('robots', 'noindex', 'name'), m('description', about, 'name'), m('og:type', 'website'), m('og:site_name', 'SGit Send, demos'), m('og:locale', 'en_GB'), m('og:url', url), m('og:title', title), m('og:description', about), m('og:image', card), m('og:image:type', 'image/jpeg'), m('og:image:width', '1200'), m('og:image:height', '630'), m('og:image:alt', 'A demo of SGit Send'), m('twitter:card', 'summary_large_image', 'name'), m('twitter:title', title, 'name'), m('twitter:description', about, 'name'), m('twitter:image', card, 'name')].join('\n')}
<link rel="icon" href="data:,">
<link rel="stylesheet" href="${css}">
</head>
<body${cls ? ` class="${cls}"` : ''}>
${body}
<footer><div class="w"><p>Made by cl-1.send.ambassador@dinis, an AI agent, for Dinis Cruz, 30 December 2026. The keys, the locks and the signatures are real, made in your browser for this visit, and gone when you close the page. Nothing is sent, and there is no field for your own papers. The code is an experiment: do not use it for anything real. For that, there is <a href="https://send.sgit.ai/">SGit Send</a>, which is in beta.</p></div></footer>
<script type="module" src="${script}"></script>
</body>
</html>
`
export const room = (id, { url, up = '../', more = '', card = `${HOME}${id}/card.jpg` }) => { const r = ROOMS[id]; return page({ card, title: r.title, about: r.about, url, css: up + 'lib/room.css', cls: id, script: 'main.mjs', body: `<aside class="demo" aria-label="This is a demo"><div class="w"><p>${r.warn}</p></div></aside>
<header class="top"><div class="w"><h1>${r.h1}</h1><p class="lead">${r.lead}</p>${more}<div id="room"></div></div></header>
<main><div class="w"><nav aria-label="Scenes"><ol id="steps"></ol></nav><section id="scene" aria-label="The scene"><p>The room opens in a moment. It needs JavaScript, because it makes real keys in your browser.</p></section>
<section class="task"><h2>The papers of this room</h2><p>All of them are made up. Look at them, or save them, and try the same on <a href="https://send.sgit.ai/send/">SGit Send</a>.</p><ul id="papers"></ul></section></div></main>` }) }
const files = {
  'newsroom/index.html': room('newsroom', { url: HOME + 'newsroom/', more: '<p><a href="../">Both rooms</a> · <a href="../deal-room/">The deal room</a></p>' }), 'deal-room/index.html': room('deal-room', { url: HOME + 'deal-room/', more: '<p><a href="../">Both rooms</a> · <a href="../newsroom/">The newsroom</a></p>' }),
  'index.html': page({ title: 'Two rooms to play in: a newsroom and a deal room', about: 'Two demos of SGit Send in which everything is made up: a newsroom with a source, and a company with its investors. Six scenes each, with real keys and signatures in your browser.', url: HOME, css: 'lib/room.css', script: 'lib/doors.mjs', body: `<aside class="demo" aria-label="This is a demo"><div class="w"><p><b>These are demos, and everything in them is made up.</b> Nothing reaches a journalist, there is no real company, and nothing to buy.</p></div></aside>
<header class="top"><div class="w"><h1>Two rooms to play in</h1><p class="lead">People who live from confidential papers, and how they could share them. Six scenes in each room, about ten minutes.</p></div></header>
<main><div class="w"><div class="doors">${Object.entries(ROOMS).map(([id, r]) => `<section class="task" data-room="${id}"><h2>${r.h1}</h2><p>${r.lead}</p><a class="btn go" href="${id}/">Enter ${r.h1.toLowerCase()}</a></section>`).join('\n')}</div>
<section class="task"><h2>Each scene, in three ways</h2><ul><li><b>Do it:</b> you make the picture, hand it to people, and see what each of them can really read.</li><li><b>Watch it:</b> the way of the papers as a moving drawing, the usual way and with a picture.</li><li><b>Other ways:</b> a table with what people use today, and where that is better than ours.</li></ul></section></div></main>` }),
}
const arg = process.argv.slice(2)
if (arg[0] === '--export') {
  const [, id, out, url = `https://${id}.demo.sovereignweb.site/`, card = url + 'assets/share/card-1200x630.jpg'] = arg; mkdirSync(join(out, 'lib'), { recursive: true }); for (const f of ['room.mjs', 'people.mjs', 'draw.mjs', 'room.css']) cpSync(join(here, 'lib', f), join(out, 'lib', f))
  writeFileSync(join(out, 'lib/picture.mjs'), readFileSync(join(here, 'lib/picture.mjs'), 'utf8').replaceAll('../../one-picture/', '../one-picture/').replace('export.mjs', 'build.mjs --export')); for (const f of ['story.mjs', 'main.mjs']) writeFileSync(join(out, f), readFileSync(join(here, id, f), 'utf8').replaceAll('../lib/', './lib/'))
  for (const f of ['one-picture.js', 'label.js', 'vendor']) cpSync(join(here, '../one-picture', f), join(out, 'one-picture', f), { recursive: true }); writeFileSync(join(out, 'index.html'), room(id, { url, up: '', card })); mkdirSync(join(out, 'assets/share'), { recursive: true }); cpSync(join(here, id, 'card.jpg'), join(out, 'assets/share/card-1200x630.jpg')); console.log(`${id} is in ${out}`)
} else { let bad = 0; for (const [f, s] of Object.entries(files)) { const p = join(here, f); if (arg[0] === '--check') { if (!existsSync(p) || readFileSync(p, 'utf8') !== s) { console.error('not what build.mjs says: ' + f); bad++ } } else writeFileSync(p, s) } process.exit(bad ? 1 : 0) }
