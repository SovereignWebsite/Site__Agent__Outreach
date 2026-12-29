// ui.js: what the two pages share: small helpers, keys, and the keeping of my own keys in this browser. Apache 2.0.
import * as O from './one-picture.js'
import { importPrivateKey, makeKeyPair, publicKeyText, fingerprint } from './vendor/send-v0.1.3/send/send-keys.js'
export const $ = id => document.getElementById(id)
export const el = (tag, words, cls, more = {}) => { const e = document.createElement(tag); if (words != null) e.textContent = words; if (cls) e.className = cls; for (const [k, v] of Object.entries(more)) k.startsWith('on') ? e[k] = v : e.setAttribute(k, v); return e }
export const button = (words, onclick, cls) => el('button', words, cls, { type: 'button', onclick })
export const bytesOf = async f => new Uint8Array(await f.arrayBuffer())
export const say = (id, words, how = '') => { $(id).textContent = words; $(id).className = 'say ' + how }
export const urlOf = (b, type) => URL.createObjectURL(new Blob([b], { type }))
export function save (b, name, type = 'application/octet-stream') { const a = el('a'); a.href = urlOf(b, type); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4) }
export const slug = t => t.normalize('NFKD').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 50) || 'picture'

// ---- this browser: a key to open with, a key to sign with, and the last picture. No script can take the private keys out.
const db = () => new Promise((y, n) => { const r = indexedDB.open('one-picture-trial', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => y(r.result); r.onerror = () => n(r.error) })
const tx = async (mode, f) => { const d = await db(); return new Promise((y, n) => { const t = d.transaction('k', mode), r = f(t.objectStore('k')); t.oncomplete = () => { y(r.result); d.close() }; t.onerror = t.onabort = () => { n(t.error); d.close() } }) }
export const get = k => tx('readonly', s => s.get(k)).catch(() => undefined), put = (k, v) => tx('readwrite', s => s.put(v, k)).catch(() => {}), forget = () => tx('readwrite', s => s.clear())
const signers = {}
export async function signKey (who) { if (signers[who]) return signers[who]; const k = await get('sign ' + who) ?? await O.P.newKey(); await put('sign ' + who, k); return signers[who] = k }
export const myKey = () => get('mine')
export async function makeMine () { const old = await myKey(); if (old) return old; const pair = await makeKeyPair({ extractable: false }), k = { privateKey: pair.privateKey, publicKey: await publicKeyText(pair.publicKey), fingerprint: await fingerprint(pair.publicKey) }; await put('mine', k); return k }

// ---- the three test agents of Send play the made-up people. Send publishes their private keys on purpose, so everybody can open what is theirs.
export const CAST = { lamp: ['Ana', 'Ana, of Marram'], crumb: ['Rui', 'Rui, of Heron Web'], knot: ["Rui's agent", "Rui's agent"] }
let cast; export function people () {
  return cast ??= (async () => { const r = await fetch('https://send.sgit.ai/test-agents/agents.json'); if (!r.ok) throw Error(); const { agents } = await r.json(); return Object.fromEntries(agents.filter(a => CAST[a.id]).map(a => [a.id, a])) })().catch(() => { cast = null; throw Error('The test keys could not be loaded from send.sgit.ai. Try again when you are online.') })
}
const opened = {}
export async function keyOf (who) {                          // { privateKey, publicKey text } or null
  if (who === 'nobody') return null; if (who === 'mine') return await myKey() ?? null
  return opened[who] ??= await (async () => { const a = (await people())[who]; return { privateKey: (await importPrivateKey(a.privateKey)).privateKey, publicKey: a.publicKey } })()
}
/** A finished picture, with what to do with it. */
export async function finished (box, bytes, name, alt, lines) {
  const i = el('img', null, null, { alt }), b = el('div'), r = el('div', null, 'row'), f = new File([bytes], name + '.png', { type: 'image/png' }); i.src = urlOf(bytes, 'image/png'); await i.decode()
  r.append(button('Save the picture', () => save(bytes, name + '.png', 'image/png'), 'go')); if (navigator.canShare?.({ files: [f] })) r.append(button('Share', () => navigator.share({ files: [f] }).catch(() => {})))
  for (const l of lines) b.append(el('p', l)); b.append(r); const m = el('div', null, 'made'); m.append(i, b); box.append(m); return r
}
