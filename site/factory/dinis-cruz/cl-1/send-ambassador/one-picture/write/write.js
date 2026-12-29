// write.js: one picture, several messages, each for whom you choose. Everything happens in this page. Apache 2.0.
import * as O from '../one-picture.js'
import { drawLabel, drawKey, size } from '../label.js'
import { $, el, button, bytesOf, say, slug, put, people, makeMine, signKey, CAST, finished } from '../ui.js'
import { readPublicKey } from '../vendor/send-v0.1.3/send/send-keys.js'
let cover = null, count = 0; const parts = [], all = { files: [] }
function filesBox (box, part, id) {
  const u = el('ul', null, 'files'), i = el('input', null, null, { type: 'file', multiple: '', id }), l = el('label', 'Files: pictures, documents, tables', 'q', { for: id }); const list = () => u.replaceChildren(...part.files.map((f, n) => { const li = el('li', `${f.name}, ${size(f.data.length)}`), b = button('Remove', () => { part.files.splice(n, 1); list() }); b.setAttribute('aria-label', 'Remove ' + f.name); li.append(b); return li }))
  i.onchange = async () => { for (const f of [...i.files]) part.files.push({ name: f.name, data: await bytesOf(f) }); i.value = ''; list() }; part.list = list; box.append(l, i, u)
}
filesBox($('allfiles'), all, 'f0')
function add (preset = {}) {
  const n = ++count, p = { files: [] }, s = el('section', null, 'panel'), id = 'p' + n, h = el('h2', `A locked message`), says = el('input', null, null, { type: 'text', id: id + 's', maxlength: 80 }), msg = el('textarea', null, null, { id: id + 'm', maxlength: 4000 }), checks = el('fieldset'), c = el('div', null, 'checks'), key = el('textarea', null, null, { id: id + 'k', rows: 3, spellcheck: 'false' })
  says.value = preset.says ?? ''; msg.value = preset.message ?? ''; checks.append(el('legend', 'Who can open it?'))
  for (const [k, [, long]] of Object.entries(CAST)) { const l = el('label'), i = el('input', null, null, { type: 'checkbox', value: k }); i.checked = preset.to?.includes(k) ?? false; l.append(i, `${long} (made up)`); c.append(l) }
  const l = el('label'), other = el('input', null, null, { type: 'checkbox' }); other.checked = preset.other ?? false; l.append(other, 'Whoever gets the key from me, as a second picture'); c.append(l); checks.append(c)
  s.append(h, el('label', 'What does the label say about it? Everybody can read this', 'q', { for: id + 's' }), says, checks, el('label', "Or paste somebody's public key", 'q', { for: id + 'k' }), key, el('label', 'The message', 'q', { for: id + 'm' }), msg); filesBox(s, p, id + 'f'); const r = el('div', null, 'row'); r.append(button('Remove this message', () => { parts.splice(parts.indexOf(p), 1); s.remove() })); s.append(r)
  p.read = async () => { const to = [...c.querySelectorAll('input[value]:checked')].filter(i => CAST[i.value]).map(i => i.value), cast = to.length ? await people() : {}, keys = to.map(k => cast[k].publicKey); if (key.value.trim()) { await readPublicKey(key.value); keys.push(key.value.trim()) } if (other.checked && keys.length) throw Error('One message goes to keys, or it has a key picture. Make a second message for the other way.'); if (!other.checked && !keys.length) throw Error(`Say who can open "${says.value || 'the locked message'}".`); return { says: says.value, to: other.checked ? null : keys, message: msg.value, files: p.files } }
  p.files.push(...preset.files ?? []); p.list(); parts.push(p); $('parts').append(s); if (!preset.quiet) says.focus()
}
$('add').onclick = () => add()
$('cover').onchange = async e => { const f = e.target.files[0]; if (!f) { cover = null; return } try { const i = await createImageBitmap(f), k = Math.min(1, 1200 / i.width), c = el('canvas'); c.width = i.width * k; c.height = i.height * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); cover = await bytesOf(await new Promise(r => c.toBlob(r, 'image/jpeg', .88))) } catch { cover = null; say('state', 'This browser can not open that picture.', 'bad') } }
$('example').onclick = () => { const T = new TextEncoder(); $('title').value = 'For Rui: your new site'; $('by').value = 'Ana, of Marram'; $('message').value = 'Rui, the site is ready to look at. What everybody may read is here. The rest is locked, each part for one of you.'; $('question').value = 'When shall we put it live?'; $('answers').value = 'This week\nAfter the holidays\nI have a question first'
  add({ quiet: 1, says: 'For Rui', to: ['crumb'], message: 'These are the notes that I did not want in the chat.', files: [{ name: 'notes.md', data: T.encode('# Before we go live\n\n- The contact form still sends to the old address\n- Two photos need your yes\n') }] })
  add({ quiet: 1, says: "For Rui's agent", to: ['knot'], message: 'Please check the list, and say what is missing. Rui decides what happens with it.', files: [{ name: 'pages.csv', data: T.encode('page,state\nHome,ready\nContact,form to check\nPhotos,two to approve\n') }] })
  add({ quiet: 1, says: 'The login', other: true, message: 'User: rui\nPassword: Harbour-Blue-42 (made up)' }); say('state', 'An example is filled in. Everything in it is made up.', 'good') }
$('make').onclick = async () => {
  $('make').disabled = true; $('out').textContent = ''; say('state', 'Working. The first time this takes a few seconds, because this browser makes your key…'); try {
    const read = []; for (const p of parts) read.push(await p.read()); const mine = $('answer').checked ? (await makeMine()).publicKey : null, by = $('by').value.trim(), title = $('title').value.trim(); if (!title) throw Error('Give the picture a title first.')
    const m = await O.make({ title, by, look: $('look').value, message: $('message').value, files: all.files, ask: { question: $('question').value, answers: $('answers').value.split('\n') }, parts: read, answerTo: mine, cover }, (step, page) => drawLabel(step, page, cover), await signKey('mine')); await put('last', m.picture)
    const r = await finished($('out'), m.picture, slug(title), 'The picture that you made', [`One picture, ${size(m.picture.length)}. Send it as a file or a document. As a photo, a chat keeps the label and throws away what is inside.`, `The number of your key is ${await O.P.fingerprint(await crypto.subtle.exportKey('jwk', (await signKey('mine')).publicKey))}. Tell it to them another way, for example on a call. Until they compare it, your name is only what somebody typed.`]); const a = el('a', 'Open it as the others see it', 'btn', { href: '../open/#last' }); r.append(a)
    for (const k of m.keys) await finished($('out'), await O.keyPicture(k, await drawKey(k.says, by, k.id)), 'key-' + slug(k.says), `The key picture for ${k.says}`, [`The key of "${k.says}". Send it another way: another chat, or an e-mail. Whoever has both pictures can open that part.`]); say('state', 'Ready.', 'good')
  } catch (e) { say('state', e.message, 'bad') } $('make').disabled = false
}
$('ready').dataset.ready = 'yes'
