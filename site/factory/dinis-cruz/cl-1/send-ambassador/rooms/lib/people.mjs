// people.mjs: the people of a room and their keys. The people are invented, the keys are real: made in this tab, never kept, never sent. Apache 2.0.
import * as O from './picture.mjs'
const made = new Map()
/** { id, publicKey (text), privateKey, sign, number }. number is for the two keys together: what people compare. */
export function keysOf (id) {
  if (!made.has(id)) made.set(id, (async () => {
    const [pair, sign] = await Promise.all([O.makeKeyPair({ extractable: false }), O.P.newKey()]), publicKey = await O.publicKeyText(pair.publicKey), signer = await O.numberOf(await crypto.subtle.exportKey('jwk', sign.publicKey))
    return { id, publicKey, privateKey: pair.privateKey, sign, signer, number: (await O.P.sha(new TextEncoder().encode(publicKey + '|' + signer))).slice(0, 32).match(/..../g).join(' ') }
  })()); return made.get(id)
}
/** Whose key signed this? From the people of the room, and never from the picture. */
export async function whose (signer, ids) { for (const id of ids) if ((await keysOf(id)).signer === signer) return id; return null }

// ---- one item in one picture, for whoever has it or for some keys
export async function wrap ({ title, by, who, look, message, parts, open }, cover) {
  const sign = (await keysOf(who)).sign, list = []; for (const p of parts) list.push({ says: p.says, to: await Promise.all(p.to.map(async id => (await keysOf(id)).publicKey)), message: p.message ?? '', files: p.files })
  return (await O.make({ title, by, look, message, files: open, parts: list, cover, answerTo: (await keysOf(who)).publicKey }, (step, page) => O.drawLabel(step, page, cover), sign)).picture
}
/** What one person can read in a picture. Somebody without a key reads the open part only. */
export async function reads (picture, id) {
  const o = await O.open(picture), out = { whole: o.whole, open: [], mine: [], shut: 0, bytes: 0, start: '', message: o.page.message }; const take = async (page, files, to) => { if (page.message && to !== out.open) to.push({ name: null, data: page.message }); for (const n of page.files) to.push({ name: n, data: await files.get(n).take() }) }
  await take(o.page, o.files, out.open); const key = id ? await keysOf(id) : null
  for (const l of o.page.locked) { const p = key && await O.unlock(o, l.part, { privateKey: key.privateKey }); if (p) await take(p.page, p.files, out.mine); else { const b = await o.files.get(l.file).take(); out.shut++; out.bytes += b.length; out.start ||= [...b.slice(12, 60)].map(x => x.toString(16).padStart(2, '0')).join(' ') } } return out
}

// ---- a document with approvals: the parcel of the newsroom, with a label of our own
export const pack = async (o, draw) => O.P.pack({ files: o.files, title: o.title, message: o.message, by: o.by }, draw, (await keysOf(o.who)).sign)
export const add = async (bytes, o, draw) => O.P.add(bytes, { kind: o.kind ?? 'approved', message: o.message, by: o.by }, draw, (await keysOf(o.who)).sign)
/** The same picture with one file changed, by somebody who has no key of the people who signed. */
export async function change (bytes, name, from, to) {
  const d = O.B.look(bytes), pic = bytes.slice(0, d.pictureEnd), files = []; for (const f of d.zip.files) { let data = await O.B.take(bytes, f); if (f.name === 'files/' + name) data = new TextEncoder().encode(new TextDecoder().decode(data).replace(from, to)); files.push({ name: f.name, data }) } return O.B.join(pic, await O.B.zip(files), 'after')
}
export const check = async bytes => { const p = await O.P.open(bytes), steps = []; for (const s of p.steps) steps.push({ kind: s.step.kind, by: s.step.by, message: s.step.message, good: s.good, signer: s.good ? await O.numberOf(s.step.key) : null }); return { whole: p.whole, problems: p.problems, steps, files: p.files } }

// ---- hidden data in a photo, really in the file: an XMP record in a JPEG
const TE = new TextEncoder(), TD = new TextDecoder('latin1'), NS = 'http://ns.adobe.com/xap/1.0/\0'
export function hide (jpeg, fields) { const x = TE.encode(NS + `<x:xmpmeta xmlns:x="adobe:ns:meta/"><r>${Object.entries(fields).map(([k, v]) => `<${k}>${v}</${k}>`).join('')}</r></x:xmpmeta>`), n = x.length + 2, o = new Uint8Array(jpeg.length + n + 2); o.set(jpeg.subarray(0, 2)); o.set([255, 225, n >> 8, n & 255], 2); o.set(x, 6); o.set(jpeg.subarray(2), 4 + n); return o }
const parts = function * (b) { let p = 2; while (p + 4 < b.length && b[p] === 255 && b[p + 1] !== 218) { const n = 2 + (b[p + 2] << 8 | b[p + 3]); yield [p, n, b[p + 1]]; p += n } yield [p, b.length - p, 0] }
export function hidden (jpeg) { for (const [p, n, m] of parts(jpeg)) if (m === 225) { const t = TD.decode(jpeg.subarray(p + 4, p + n)); if (t.startsWith(NS)) return Object.fromEntries([...t.matchAll(/<(\w+)>([^<]+)<\/\1>/g)].map(m => [m[1], m[2]])) } return {} }
export function clean (jpeg) { const keep = [jpeg.subarray(0, 2)]; for (const [p, n, m] of parts(jpeg)) if (m !== 225) keep.push(jpeg.subarray(p, p + n)); const o = new Uint8Array(keep.reduce((s, x) => s + x.length, 0)); let at = 0; for (const x of keep) { o.set(x, at); at += x.length } return o }
