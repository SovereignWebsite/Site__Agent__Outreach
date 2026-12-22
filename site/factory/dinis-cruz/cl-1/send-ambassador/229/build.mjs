// Builds the pages of "Who it is for" (issue 229) from groups.json and features.json. No dependencies.
//   node build.mjs           writes pages/*.html and plan.md
//   node build.mjs --check   fails when a page or the plan says something else than the data
//   add --site <file>        also fails when a status differs from the site's own features.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STEPS, BRANDS, tree, brandCard, secretCard } from './parts/draw.mjs';
const here = dirname(fileURLToPath(import.meta.url)), rd = (f) => readFileSync(join(here, f), 'utf8');
const { features, states, checked } = JSON.parse(rd('features.json')), { groups, contact } = JSON.parse(rd('groups.json'));
const BASE = 'https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send-ambassador/229/pages/';
const CARD = 'https://outreach.agents.sovereignweb.site/assets/share/card-1200x630.jpg';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const css = rd('parts/look.css') + rd('parts/group.css'), hills = rd('parts/hills.svg').trim();
const issue = (n) => `https://github.com/SovereignWebsite/Issues__Send/issues/${n}`;
const day = new Date(checked + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const drawn = groups.filter((g) => g.drawn);

// The state decides the column. A page cannot put a feature on the wrong side: the build stops.
function side(g, col) {
  return g[col].map((id) => {
    const f = features[id]; if (!f) throw Error(`${g.id}: no feature "${id}"`);
    if (!states[f.status]) throw Error(`${id}: unknown state "${f.status}"`);
    return { id, ...f };
  });
}
function split(g) { const all = [...side(g, 'today'), ...side(g, 'coming')]; return { now: all.filter((f) => f.status !== 'proposed'), next: all.filter((f) => f.status === 'proposed') }; }
const item = (f) => `<li data-feature="${f.id}" data-state="${f.status}"><b>${esc(f.title)}</b>${f.status === 'trial' ? '<span class="tag">trial: made-up secrets only</span>' : ''}<p>${esc(f.text)}</p>${f.status === 'proposed' ? (f.issue ? `<a class="link" href="${issue(f.issue)}">Follow the work<span class="vh"> on: ${esc(f.title)}</span></a>` : '') : (f.see ? `<a class="link" href="${f.see}">See it<span class="vh">: ${esc(f.title)}</span></a>` : '')}</li>`;
const href = (g) => g.button.to === 'talk' ? (contact.talk || '#talk') : g.button.to;
const btn = (g) => `<a class="btn" href="${href(g)}">${esc(g.button.text)}</a>`;

const HERO = {
  msps: () => `<div class="brandbox" data-brand="marram">${brandCard()}
<div class="try"><fieldset><legend>See it in another brand</legend>${['marram', 'ferncombe', 'send'].map((b, i) => `<label><input type="radio" name="brand" value="${b}"${i ? '' : ' checked'}> ${BRANDS[b].name}</label>`).join('')}</fieldset>
<label class="nm" for="co">Or type your company's name</label><input type="text" id="co" maxlength="18" autocomplete="off">
<p>A drawing, to show the idea. What you type stays on this page. Marram and Ferncombe are made up.</p></div></div>`,
  logins: () => `<div>${secretCard()}<div class="say">And say this on a call: <b>maple river candle orbit velvet stone</b></div></div>`,
};
const EXTRA = {
  msps: () => `<section class="sec sec--soft" data-block="send-pair"><div class="wrap pair">${tree()}<div class="pair__w"><h2>You already have the customers, and their trust</h2><p class="lead">You put it in place once. Each customer uses it with its own clients, and everybody sees your name.</p>
<h3>Who looks after it? You choose</h3><ul class="fork"><li><b>You do</b>You have the code, and you run it. You owe us nothing, not even a message.</li><li><b>We do it with you</b>We make the changes you ask for. We are still working out what "keeping it up to date" includes, so talk to us about what you need.</li></ul></div></div></section>`,
  logins: () => `<section class="sec sec--soft" data-block="send-chats"><div class="wrap"><div class="sec__head"><h2>The same chat, twice</h2><p class="lead">A made-up client, a made-up login. Look at what is still there three months later.</p></div><div class="chats">
<div class="chat"><h3>The password in the chat</h3><time datetime="2026-09-21">Monday, 21 September</time><p class="msg msg--me msg--open">Your new site is ready! Here is the login: <code>maren</code><code>Harbour-Blue-42</code></p><p class="msg">Lovely, thank you</p><time datetime="2026-12-21">Monday, 21 December</time><p class="after"><b>It is still there.</b> Anyone who opens this chat can read it: on a lost phone, on a shared computer, in a backup.</p></div>
<div class="chat"><h3>The password in a picture</h3><time datetime="2026-09-21">Monday, 21 September</time><div class="msg msg--me">${secretCard('')}Your new site is ready! Open this picture at send.sgit.ai. I will call you with the words.</div><p class="call"><b>On the phone</b>"maple river candle orbit velvet stone"</p><time datetime="2026-12-21">Monday, 21 December</time><p class="after"><b>A picture is still there.</b> Without the words, it does not show the login. After the end date, our page refuses to open it at all.</p></div>
</div><p class="checked"><b>One habit to keep:</b> ask your client to change the password after the first login. Then the old one is worth nothing, wherever it is.</p></div></section>`,
};
const SCRIPT = {
  msps: `var x=document.querySelector('.brandbox'),t=document.getElementById('b-name'),c=document.getElementById('co');
var put=function(){var v=c.value.trim(),d=x.querySelector('input[type=radio]:checked');x.dataset.brand=d.value;t.textContent=v||d.parentNode.textContent.trim();t.setAttribute('font-size',t.textContent.length>14?21:27)};
x.addEventListener('change',put);c.addEventListener('input',put);`,
};

function page(g) {
  const { now, next } = split(g), url = BASE + g.file, title = `${g.title} (mock-up)`, m = (k, v, p = 'property') => `<meta ${p}="${k}" content="${esc(v)}">`;
  const pics = STEPS[g.id](g.case.map((s) => `A drawing: ${esc(s.picture[0].toLowerCase() + s.picture.slice(1))}.`));
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${[m('robots', 'noindex', 'name'), m('description', g.lead, 'name'), m('og:type', 'website'), m('og:site_name', 'Send, mock-ups'), m('og:locale', 'en_GB'), m('og:url', url), m('og:title', title), m('og:description', g.lead), m('og:image', CARD), m('og:image:type', 'image/jpeg'), m('og:image:width', '1200'), m('og:image:height', '630'), m('og:image:alt', 'The outreach agents of the Sovereign Website'), m('twitter:card', 'summary_large_image', 'name'), m('twitter:title', title, 'name'), m('twitter:description', g.lead, 'name'), m('twitter:image', CARD, 'name')].join('\n')}
<link rel="icon" href="data:,">
<style>${css}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}</style>
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<svg width="0" height="0" class="defs" aria-hidden="true"><defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D2A40"/><stop offset=".6" stop-color="#2A6F75"/><stop offset="1" stop-color="#EDB267"/></linearGradient></defs></svg>
<aside class="mock" aria-label="About this mock-up">Mock-up for issue 229, ${day}. Not the live site.</aside>
<header class="wrap" data-block="send-top"><div class="top"><a class="name" href="https://send.sgit.ai/">send<span>.sgit.ai</span></a>
<nav aria-label="On this page"><a href="#how">How it works</a><a href="#now">What works today</a><a href="#help">Questions</a></nav><button type="button" id="look">Dark</button></div></header>
<main id="main" tabindex="-1">
<section class="stage hero" data-block="send-take">${hills}<div class="wrap">
<div class="hero__w"><p class="who-line">${esc(g.who)}</p><h1>${esc(g.title)}</h1><p class="lead">${esc(g.lead)}</p><div class="btns">${btn(g)}</div><p class="note beta">${esc(g.note)}</p></div>
${HERO[g.id]()}
</div></section>
<section class="sec" id="how" data-block="send-steps"><div class="wrap"><div class="sec__head"><h2>${esc(g.case_title)}</h2><p class="lead">${esc(g.case_lead)}</p></div>
<ol class="steps">${g.case.map((s, i) => `<li>${pics[i]}<h3><span>${i + 1}</span>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('\n')}</ol></div></section>
${EXTRA[g.id]()}
<section class="sec" id="now" data-block="send-state"><div class="wrap"><div class="sec__head"><h2>What works today, and what is coming</h2></div><div class="state">
<div class="now"><h3><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="#0B7570"/><path d="M8 15.500l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Works today</h3><ul>${now.map(item).join('\n')}</ul></div>
<div><h3><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13" fill="none" stroke="#B87A10" stroke-width="3" stroke-dasharray="5 4"/></svg>Coming, not there yet</h3><ul>${next.map(item).join('\n')}</ul></div></div>
<p class="checked">Checked on ${day}. We promise no dates.</p></div></section>
<section class="sec sec--soft" id="help" data-block="send-questions"><div class="wrap help"><div class="sec__head"><h2>Questions you may have</h2></div><div>${g.questions.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
<section class="stage end" data-block="send-take">${hills.replace(/id="hills"/, 'id="hills2"').replace(/(id="|url\(#|href="#)(?!hills2")([\w-]+)/g, '$1$2-e')}<div class="wrap"><h2>${g.id === 'msps' ? 'Tell us what your customers ask you for' : 'Send your first one'}</h2><p class="lead">${g.id === 'msps' ? 'One conversation is enough to see if this fits.' : 'Make one up, and send it to somebody you work with.'}</p><div class="btns">${btn(g)}</div>${href(g) === '#talk' ? `<p class="talk" id="talk"><b>Mock-up:</b> this button will open a message to us. The address is not chosen yet.</p>` : ''}</div></section>
</main>
<footer class="foot" data-block="send-foot"><div class="wrap"><h2>Who it is for</h2><ul>${drawn.map((o) => `<li><a href="${o.file}"${o === g ? ' aria-current="page"' : ''}>${esc(o.name)}</a></li>`).join('')}</ul><p>Beta: do not send confidential or illegal content. Drawings made as code for this mock-up. All names and secrets here are made up.</p></div></footer>
<script>
(function(){var r=document.documentElement,b=document.getElementById('look'),dark=function(){return r.dataset.theme?r.dataset.theme==='night':matchMedia('(prefers-color-scheme:dark)').matches},say=function(){b.textContent=dark()?'Light':'Dark';b.setAttribute('aria-label',dark()?'Light colours':'Dark colours')};b.onclick=function(){r.dataset.theme=dark()?'day':'night';say()};say();
${SCRIPT[g.id] || ''}})();
</script>
</body>
</html>
`;
}
function plan() {
  return `# The six pages: message, infographic, state and button

Made by \`build.mjs\` from groups.json and features.json. Change those, not this file. Features checked on ${day}.

${groups.map((g) => { const { now, next } = split(g); return `## ${g.order}. ${g.name} \`${g.address}\`

${g.drawn ? `**Mock-up:** [pages/${g.file}](pages/${g.file})` : '**Mock-up:** not drawn yet'}

- **For:** ${g.who}
- **Message:** ${g.title}
- **Under it:** ${g.lead}
- **Said in the first screen:** ${g.note}
- **The one button:** ${g.button.text}${g.button.to === 'talk' && !contact.talk ? ' (address not chosen yet)' : ''}

**The infographic: ${g.case_title}.** ${g.case_lead}

| Step | What it says | What the picture shows |
|---|---|---|
${g.case.map((s, i) => `| ${i + 1}. ${s.title} | ${s.text} | ${s.picture} |`).join('\n')}

| Works today | Coming |
|---|---|
| ${now.map((f) => f.title + (f.status === 'trial' ? ' (trial)' : '')).join('<br>')} | ${next.map((f) => `${f.title} ([${f.issue}](${issue(f.issue)}))`).join('<br>')} |
`; }).join('\n')}`;
}
// Checks on a page as it is, so that the same rules can hold for the real pages.
function problems(g, html) {
  const bad = [], seen = new Map([...html.matchAll(/data-feature="([\w-]+)" data-state="(\w+)"/g)].map((m) => [m[1], m[2]]));
  for (const id of [...g.today, ...g.coming]) if (!seen.has(id)) bad.push(`does not show "${id}"`);
  for (const [id, st] of seen) if (features[id]?.status !== st) bad.push(`says ${id} is "${st}", features.json says "${features[id]?.status}"`);
  const b = new Set([...html.matchAll(/<a class="btn" href="([^"]+)">([^<]+)/g)].map((m) => m[1] + m[2])); if (b.size !== 1) bad.push(`has ${b.size} different buttons, and not one`);
  if (/[£$€]\s?\d/.test(html)) bad.push('shows a price'); if (html.includes('\u2014')) bad.push('has an em dash');
  if (Buffer.byteLength(html) > 300 * 1024) bad.push('is over 300 KB (issue 218)');
  return bad;
}
// --site <file>: compare with the site's own list, website/data/features.json
const at = process.argv.indexOf('--site'); let bad = 0;
if (at > 0) { const list = JSON.parse(readFileSync(process.argv[at + 1], 'utf8')).sections.flatMap((x) => x.features || x.items);
  for (const [id, f] of Object.entries(features)) if (f.site) { const e = list.find((x) => x.feature.startsWith(f.site)); if (e?.status !== f.status) { console.log(`${id}: "${f.status}" here, "${e ? e.status : 'not listed'}" on the site`); bad++; } } }
const out = { 'plan.md': plan(), ...Object.fromEntries(drawn.map((g) => [`pages/${g.file}`, page(g)])) }, check = process.argv.includes('--check');
for (const [f, s] of Object.entries(out)) {
  const g = drawn.find((x) => f.endsWith(x.file)), now = check ? (existsSync(join(here, f)) ? rd(f) : '') : s;
  const p = g ? problems(g, now) : []; if (check && now !== s) p.push('is not what the data says: run node build.mjs');
  for (const x of p) { console.log(`${f} ${x}`); bad++; }
  if (!check) writeFileSync(join(here, f), s);
}
console.log(bad ? `${bad} problems` : `${Object.keys(out).length} files ${check ? 'agree with' : 'written from'} the data`); process.exit(bad ? 1 : 0);
