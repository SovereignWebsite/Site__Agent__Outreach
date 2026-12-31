// open.js: shows what is in a picture. The words and the files are the sender's; every button is ours, and nothing from a picture runs.
import * as O from '../one-picture.js'
import { drawLabel, size } from '../label.js'
import { $, el, button, bytesOf, say, urlOf, save, slug, get, keyOf, myKey, makeMine, signKey, CAST, finished } from '../ui.js'
const IMAGE = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' }, ending = n => (/\.([a-z0-9]+)$/i.exec(n)?.[1] ?? '').toLowerCase(), base = n => n.split('/').pop()
const TD = new TextDecoder('utf-8', { fatal: true })
let thread = [], keys = [], who = 'nobody'
const nameOf = () => who === 'mine' ? '' : CAST[who]?.[1] ?? ''

function rows (t) { const out = [[]]; let f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"' && t[i + 1] === '"') { f += c; i++ } else if (c === '"') q = false; else f += c } else if (c === '"') q = true; else if (c === ',') { out.at(-1).push(f); f = '' } else if (c === '\n') { out.at(-1).push(f.replace(/\r$/, '')); f = ''; out.push([]) } else f += c } out.at(-1).push(f); return out.filter(r => r.some(x => x)) }
function table (t) { const [h, ...b] = rows(t), x = el('table'), th = el('thead'), tb = el('tbody'), r = el('tr'); for (const c of h ?? []) r.append(el('th', c, null, { scope: 'col' })); th.append(r); for (const l of b.slice(0, 500)) { const r = el('tr'); for (const c of l) r.append(el('td', c)); tb.append(r) } x.append(th, tb); return x }
function prose (t) {                                          // headings, lists and paragraphs of Markdown, as text. No links and no HTML: an address stays words.
  const d = el('div'); for (const p of t.replace(/\r/g, '').split(/\n{2,}/)) { const h = /^#{1,4} +(.*)/.exec(p); if (h) { d.append(el('h4', h[1])); const rest = p.split('\n').slice(1).join('\n'); if (rest.trim()) d.append(el('p', rest, 'words')) } else if (/^[-*] /.test(p)) { const u = el('ul'); for (const l of p.split(/\n(?=[-*] )/)) u.append(el('li', l.replace(/^[-*] /, '').replace(/\*\*/g, ''))); d.append(u) } else if (p.trim()) d.append(el('p', p.replace(/\*\*/g, ''), 'words')) } return d
}
async function show (box, page, files) {
  if (page.message) box.append(el('p', page.message, 'words'))
  const list = page.files.filter(n => files.has(n)), pics = list.filter(n => IMAGE[ending(n)]), rest = list.filter(n => !IMAGE[ending(n)])
  if (pics.length) { const u = el('ul', null, 'pics'); for (const n of pics) { const li = el('li'), b = await files.get(n).take(), src = urlOf(b, IMAGE[ending(n)]), t = button(null, () => { $('big').src = src; $('big').alt = base(n); $('bigname').textContent = base(n); $('bigsave').onclick = () => save(b, base(n), IMAGE[ending(n)]); $('look').showModal() }), i = el('img', null, null, { alt: '' }); i.src = src; t.append(i, el('span', base(n).replace(/\.\w+$/, '').replace(/[-_]/g, ' ').replace(/^\d+ /, ''))); li.append(t); u.append(li) } box.append(u) }
  for (const n of rest) {
    const b = await files.get(n).take(), d = el('details', null, 'doc'), s = el('summary', `${base(n)} · ${size(b.length)}`), v = el('div'); let words = null; if (b.length < 1e6 && ['txt', 'md', 'csv', 'json'].includes(ending(n))) try { words = O.text(TD.decode(b), 1e6) } catch {}
    if (words != null) v.append(ending(n) === 'csv' ? table(words) : ending(n) === 'md' ? prose(words) : el('pre', words)); else v.append(el('p', 'This kind of file is not shown here. Save it, and open it only if you expect it.'))
    v.append(button('Save', () => save(b, base(n)))); d.append(s, v); if (rest.length === 1 && words != null) d.open = true; box.append(d)
  }
}
async function card (t) {
  const o = t.opened, box = el('article', null, 'got'), h = el('header'), sign = el('p', null, 'sign' + (o.whole ? '' : ' bad')); h.append(el('p', `From ${o.known ?? `"${o.by || 'no name'}", as they typed it`} · ${o.at.slice(0, 10)}`), el('h2', o.title)); box.append(h)
  sign.textContent = o.whole ? `Everything is as it was signed. ${o.known ? `We know the key: ${o.known}` : 'We do not know the key, so the name is only what somebody typed. Compare its number with the sender another way, for example on a call'}. Number: ${o.signer}` : `Be careful: this is not as it was signed. ${o.problems.join(' ')}`; box.append(sign)
  if (!o.whole || !o.page) { if (o.whole) sign.append(' This is a parcel of the newsroom with no page in it, so there is nothing to show here.'); return box }
  const parts = el('div', null, 'parts'); let answerTo = o.page.answerTo, ask = o.page.ask
  if (o.page.message || o.page.files.length) { const p = el('section', null, 'part'); p.append(el('span', 'For everybody who has this picture', 'tag')); await show(p, o.page, o.files); parts.append(p) }
  const me = await keyOf(who).catch(() => null)
  for (const l of o.page.locked) {
    let got = null, words = ''; try { for (const k of keys) got ??= await O.unlock(o, l.part, { key: k }); if (!got && me) got = await O.unlock(o, l.part, { privateKey: me.privateKey }) } catch (e) { words = e.message }
    const p = el('section', null, 'part ' + (got ? 'yours' : 'shut')); p.append(el('span', got ? 'Unlocked for you' : l.keys ? 'Locked for somebody' : 'Locked: the key comes another way', 'tag'), el('h3', l.says))
    if (got) { await show(p, got.page, got.files); if (got.page.ask) ask = got.page.ask } else p.append(el('p', words || (l.keys ? `${l.keys.length === 1 ? 'One key opens' : l.keys.length + ' keys open'} this part (${size(o.files.get(l.file)?.size ?? 0)}), and it is not yours${who === 'nobody' ? ', as nobody' : ''}. The picture does not say whose it is.` : 'Drop the key picture on this page, and this part opens.'), 'small')); parts.append(p)
  }
  if (answerTo && who === 'mine' && !await keyOf(who)) parts.append(el('p', 'Your key is being made. The place for your answer comes here in a few seconds.', 'small'))          // draw() runs again when the key is there, and would throw a begun answer away
  else if (answerTo && who !== 'nobody') parts.append(answer(o, ask, answerTo)); else if (answerTo) parts.append(el('p', 'To answer, choose who you are at the top. With a key of your own, the answer can come back locked for you too.', 'small'))
  box.append(parts); return box
}
function answer (o, ask, to) {
  const s = el('section', null, 'answer'), f = el('fieldset'), id = 'a' + o.page.id.slice(0, 8), out = el('div'), st = el('p', '', 'say', { role: 'status', id: id + 's' }); let files = []
  s.append(el('h3', `Answer ${o.by.split(',')[0] || 'them'}`)); if (!o.known) s.append(el('p', 'Your answer is locked for the key that came in this picture. If somebody else typed this name, they can read it. Compare the number first.', 'small')); if (ask) { const c = el('div', null, 'checks'); f.append(el('legend', ask.question)); for (const a of ask.answers) { const l = el('label'), i = el('input', null, null, { type: 'radio', name: id, value: a }); l.append(i, a); c.append(l) } f.append(c); s.append(f) }
  const ta = el('textarea', null, null, { id: id + 't', maxlength: 4000 }), nm = el('input', null, null, { type: 'text', id: id + 'n', maxlength: 60 }), pick = el('input', null, null, { type: 'file', multiple: '', id: id + 'f' }); nm.value = nameOf()
  s.append(el('label', 'Your words', 'q', { for: id + 't' }), ta, el('label', 'Your name', 'q', { for: id + 'n' }), nm, el('label', 'Files, if you like', 'q', { for: id + 'f' }), pick)
  const go = button('Make my answer', async () => {
    go.disabled = true; st.className = 'say'; st.textContent = 'Working…'; out.textContent = ''; try {
      files = []; for (const x of pick.files) files.push({ name: x.name, data: await bytesOf(x) }); const c = s.querySelector('input[type=radio]:checked')?.value, words = [c ? `${ask.question}\n${c}` : '', ta.value.trim()].filter(Boolean).join('\n\n'); if (!words && !files.length) throw Error('Write something, choose an answer or add a file.')
      const mine = await keyOf(who), sk = await signKey(who), by = nm.value.trim() || 'Somebody', first = o.by.split(',')[0] || 'you'
      const m = await O.make({ title: `An answer for ${first}`, by, look: 'ink', message: `This is my answer to "${o.title}". Only you can read it.`, answers: o.page.id, answerTo: mine.publicKey, parts: [{ says: `For ${first}`, to: [to], message: words, files }] }, (step, page) => drawLabel(step, page, null), sk)
      await finished(out, m.picture, 'answer-' + slug(by), `The picture with the answer of ${by}`, ['Send this picture back, as a file. Your words are locked for the key that came with the picture you got.', 'Your own public key is in it, so the next message to you can be locked too. Nobody had to ask for a key.']); st.className = 'say good'; st.textContent = 'Your answer is ready.'
    } catch (e) { st.className = 'say bad'; st.textContent = e.message } go.disabled = false
  }, 'go'); const r = el('div', null, 'row'); r.append(go); s.append(r, st, out); return s
}
async function draw () { const b = $('all'); const made = []; for (const t of thread) made.push(await card(t)); b.replaceChildren(...made); document.body.dataset.look = thread.at(-1)?.opened.page?.look ?? 'teal'; $('zone').classList.toggle('little', !!thread.length) }
export async function add (list) {
  say('state', 'Looking…'); let n = 0, bad = ''
  for (const b of list) try {
    if (b.length > O.MOST.picture) throw Error('This page opens pictures of up to 20 MB.'); const k = await O.readKeyPicture(b); if (k) { keys.push(k); n++; if (!thread.some(t => t.opened.page?.id === k.id)) bad = 'This is a key. Now drop the picture that it belongs to.'; continue }
    const o = await O.open(b); if (!o) throw Error('There is no page in this picture. If it came through a chat, the chat may have made it smaller, and then what was inside is gone. Ask for it again, sent as a file.')
    if (!thread.some(t => o.page && t.opened.page?.id === o.page.id && t.opened.signer === o.signer)) thread.push({ opened: o }); n++
  } catch (e) { bad = e.message }
  thread.sort((a, b) => a.opened.at < b.opened.at ? 1 : -1); await draw(); say('state', bad || (n === 1 ? 'Opened.' : `${n} opened.`), bad ? 'bad' : 'good')
}
$('who').onchange = async e => { who = e.target.value; $('mine').hidden = who !== 'mine'; if (who === 'mine') { $('mykey').textContent = 'Making a key for this browser. This takes a few seconds…'; const k = await makeMine(); $('mykey').textContent = k.publicKey } say('state', ''); await draw() }
$('copy').onclick = async () => { try { await navigator.clipboard.writeText((await myKey()).publicKey); say('state', 'Copied. Give it to somebody, and they can lock a part for you.', 'good') } catch { say('state', 'This browser does not let the page copy. Select the text and copy it.', 'bad') } }
$('choose').onclick = () => $('file').click(); $('file').onchange = async e => { const l = [...e.target.files]; e.target.value = ''; add(await Promise.all(l.map(bytesOf))) }
for (const x of ['dragover', 'dragleave', 'drop']) document.addEventListener(x, e => { e.preventDefault(); $('zone').classList.toggle('over', x === 'dragover'); if (x === 'drop' && e.dataTransfer.files.length) Promise.all([...e.dataTransfer.files].map(bytesOf)).then(add) })
document.addEventListener('paste', e => { const l = [...e.clipboardData?.files ?? []]; if (l.length) Promise.all(l.map(bytesOf)).then(add) })
for (const b of document.querySelectorAll('[data-example]')) b.onclick = async () => { try { const r = await fetch('../examples/' + b.dataset.example); if (!r.ok) throw 0; await add([await bytesOf(r)]) } catch { say('state', 'The example could not be loaded.', 'bad') } }
$('close').onclick = () => $('look').close()
if (location.hash === '#last') get('last').then(b => b && add([b])); const eg = /^#example=([\w-]+\.png)$/.exec(location.hash)?.[1]; if (eg) document.querySelector(`[data-example="${eg}"]`)?.click()
$('ready').dataset.ready = 'yes'
