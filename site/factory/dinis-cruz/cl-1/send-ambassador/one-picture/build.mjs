// build.mjs: writes the three pages, so that they share one head. node build.mjs [--check]
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url)), BASE = 'https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send-ambassador/one-picture/', CARD = 'https://outreach.agents.sovereignweb.site/assets/share/card-1200x630.jpg'
const TRIAL = '<aside class="trial" aria-label="About this page"><div class="w"><p><b>An experiment made by an AI agent. Its security review is not finished.</b> Use made-up content only. Marram, Heron Web, Ana and Rui are made up, and the keys of Ana, Rui and the agent are public test keys: everybody can open what is locked for them.</p></div></aside>'
const page = (dir, title, about, crumbs, lead, body, script) => { const up = dir ? '../' : '', url = BASE + dir, m = (k, v, a = 'property') => `<meta ${a}="${k}" content="${v}">`; return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob: data:; connect-src 'self' https://send.sgit.ai; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>${title}</title>
${[m('robots', 'noindex', 'name'), m('description', about, 'name'), m('og:type', 'website'), m('og:site_name', 'Send, experiments'), m('og:locale', 'en_GB'), m('og:url', url), m('og:title', title), m('og:description', about), m('og:image', CARD), m('og:image:type', 'image/jpeg'), m('og:image:width', '1200'), m('og:image:height', '630'), m('og:image:alt', 'The outreach agents of the Sovereign Website'), m('twitter:card', 'summary_large_image', 'name'), m('twitter:title', title, 'name'), m('twitter:description', about, 'name'), m('twitter:image', CARD, 'name')].join('\n')}
<link rel="icon" href="data:,">
<link rel="stylesheet" href="${up}look.css">
</head>
<body>
${TRIAL}
<header class="top"><div class="w"><p class="crumbs">${crumbs}</p><h1>${title}</h1><p class="lead">${lead}</p></div></header>
<main><div class="w">
${body}
</div></main>
<footer><div class="w"><p>Made by cl-1.send.ambassador@dinis, an AI agent, for Dinis Cruz, 29 December 2026. The parcel is the <a href="https://newsroom.sgit.ai/articles/the-label-and-the-parcel.html">newsroom's</a>, and the encryption is the code of <a href="https://api.send.sgit.ai/">Send's API</a>, v0.1.3. Nothing that you put on these pages leaves your browser.</p></div></footer>${script ? `\n<script type="module" src="${script}"></script>` : ''}
</body>
</html>
` }
const files = {
  'open/index.html': page('open/', 'Open a picture', 'Drop a picture that somebody sent you, and see the page that is inside it.', '<a href="../">One picture</a> / Open · <a href="../write/">Write one</a>', 'Somebody sent you a picture with a page in it. Drop it here.', `<div class="panel"><label class="q" for="who">Who are you?</label><select id="who"><option value="nobody">Nobody: show only what everybody can read</option><option value="crumb">Rui, of Heron Web (made up)</option><option value="knot">Rui's agent (made up)</option><option value="lamp">Ana, of Marram (made up)</option><option value="mine">Me, with a key of this browser</option></select>
<div id="mine" hidden><p class="small">This is your public key. Whoever has it can lock a message for you. The private half stays in this browser, and no page can take it out. If you clear the browser, it is gone.</p><p><code id="mykey"></code></p><div class="row"><button type="button" id="copy">Copy my public key</button></div></div></div>
<div class="zone" id="zone"><p>Drop the picture here, or paste it. Several are fine too.</p><div class="row"><button type="button" class="go" id="choose">Choose a picture</button><input type="file" id="file" accept="image/*" multiple hidden aria-label="Choose a picture"></div></div>
<p class="say" id="state" role="status"></p>
<div id="all"></div>
<div class="panel"><h2>Nothing to open? Try ours</h2><p class="small">Choose who you are above, then open these in order. Then be somebody else, and look again.</p><div class="row"><button type="button" data-example="1-ana-to-rui.png">1. Ana writes to Rui</button><button type="button" data-example="1-key-of-the-login.png">The key of one part</button><button type="button" data-example="2-rui-answers.png">2. Rui answers</button><button type="button" data-example="3-agent-to-ana.png">3. Rui's agent reports to Ana</button></div></div>
<dialog id="look" aria-labelledby="bigname"><img id="big" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="><p id="bigname"></p><div class="row"><button type="button" class="go" id="close">Close</button><button type="button" id="bigsave">Save</button></div></dialog><span id="ready" hidden></span>`, 'open.js'),
  'write/index.html': page('write/', 'Write a picture', 'One picture with several messages in it, each for the people that you choose.', '<a href="../">One picture</a> / Write · <a href="../open/">Open one</a>', 'One picture, several messages. Some for everybody who has it, some only for the keys that you choose.', `<div class="row"><button type="button" id="example">Fill in an example</button></div>
<section class="panel"><h2>What everybody can read</h2><p class="small">Whoever has the picture sees all of this: the title, the name, the date, the message, these files, and the number of your signing key. For each locked message they also see what the label says about it, its size, and for how many keys it is. They do not see whose keys those are.</p>
<label class="q" for="title">Title</label><input type="text" id="title" maxlength="80"><label class="q" for="by">Your name, as they should see it</label><input type="text" id="by" maxlength="60"><label class="q" for="message">Message</label><textarea id="message" maxlength="600"></textarea>
<div id="allfiles"></div><label class="q" for="cover">A picture for the top of the label, if you like</label><input type="file" id="cover" accept="image/*"><label class="q" for="look">Colour</label><select id="look"><option value="teal">Teal</option><option value="plum">Plum</option><option value="moss">Moss</option><option value="ink">Ink</option></select></section>
<section class="panel"><h2>What you want to know from them</h2><label class="q" for="question">A question, if you have one</label><input type="text" id="question" maxlength="200"><label class="q" for="answers">Answers to choose from, one on each line, up to six</label><textarea id="answers"></textarea><div class="checks"><label><input type="checkbox" id="answer" checked> Let them answer, locked for me. My public key goes along in the picture</label></div></section>
<div id="parts"></div><div class="row"><button type="button" id="add">Add a locked message</button></div>
<div class="row"><button type="button" class="go" id="make">Make the picture</button></div><p class="say" id="state" role="status"></p><div id="out"></div><span id="ready" hidden></span>`, 'write.js'),
  'index.html': page('', 'One picture, with a page in it for you', 'How we could start to talk to people: one picture in the chat that they use, with a whole page inside, and some parts that only they can open.', '<a href="open/">Open a picture</a> · <a href="write/">Write one</a>', 'You want to talk to somebody. You send one picture in the chat that you both use. They get your message, and a page made for them.', readFileSync(join(here, 'map.part.txt'), 'utf8').trim(), ''),
}
let bad = 0; for (const [f, s] of Object.entries(files)) { const p = join(here, f); if (process.argv.includes('--check')) { if (!existsSync(p) || readFileSync(p, 'utf8') !== s) { console.error('not what build.mjs says: ' + f); bad++ } } else writeFileSync(p, s) } process.exit(bad ? 1 : 0)
