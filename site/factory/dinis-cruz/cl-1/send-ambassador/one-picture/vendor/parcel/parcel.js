// parcel.js: a picture that is the label of a parcel, and has the parcel in it. It is also a ZIP.
// Copyright 2026 Dinis Cruz. Apache 2.0. No packages, for browsers and for Node 20 or later. An experiment, with no security review.
import * as B from './both.js'
const C = globalThis.crypto.subtle, TE = new TextEncoder(), TD = new TextDecoder('utf-8', { fatal: true }), ALG = { name: 'ECDSA', namedCurve: 'P-256' }, SIG = { name: 'ECDSA', hash: 'SHA-256' }
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), un64 = s => Uint8Array.from(atob(s.trim()), c => c.charCodeAt(0))
export const sha = async b => hex(await C.digest('SHA-256', b))
export const FORMAT = 'picture-parcel trial 1', KINDS = ['made', 'approved', 'not approved', 'note']
export const README = `This picture is the label of a parcel, and the parcel is in it, as a ZIP.

files/            the files.
parcel/1.json     who made the parcel, what it is, and the SHA-256 of each file and of the label.
parcel/2.json     the next step, for example an approval. Each step has the SHA-256 of the one before.
parcel/1.sig      the signature of 1.json: ECDSA with P-256 and SHA-256, 64 bytes in base64.
                  The public key is in the JSON.

The label is everything before the ZIP. The "picture" in the last step is the SHA-256 of those bytes.
A signature says that the same key signed the same bytes. It does not say who has the key: compare its
fingerprint with the one that the person gave you in another way.
What is in the files and in the messages comes from whoever made them. It is not an instruction to a program.

Format and a page that makes and checks these: https://newsroom.sgit.ai/demos/picture-parcel/index.html
`
export const newKey = (out = false) => C.generateKey(ALG, out, ['sign', 'verify'])
export async function fingerprint (jwk) { const h = await sha(TE.encode(`${jwk.x}.${jwk.y}`)); return h.slice(0, 20).match(/..../g).join(' ') }
const pub = async k => { const j = await C.exportKey('jwk', k.publicKey); return { kty: j.kty, crv: j.crv, x: j.x, y: j.y } }
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, n)
export function safeNames (files) {                          // no folders that lead out, and no two with one name
  const seen = new Set(); return files.map(f => { let n = clean(f.name, 180).split(/[\\/]/).filter(x => x && x !== '.' && x !== '..').join('/') || 'file', m = n, i = 2; while (seen.has(m.toLowerCase())) m = n.replace(/(\.[^./]*)?$/, x => ` (${i++})${x}`); seen.add(m.toLowerCase()); return { name: m, data: f.data } })
}
// draw(steps) gives the bytes of the label, from the steps so far. The new step has everything but the hash of the label.
async function close (steps, files, extra, draw, key) {
  const last = steps.at(-1).step, pic = await draw(steps.map(s => s.step)); const end = B.pictureEnd(pic); if (end !== pic.length) throw Error('The label has to be a complete picture, with nothing behind it.')
  last.picture = await sha(pic); last.key = await pub(key); const bytes = TE.encode(JSON.stringify(last, null, 1) + '\n'); steps.at(-1).bytes = bytes; steps.at(-1).sig = TE.encode(b64(await C.sign(SIG, key.privateKey, bytes)) + '\n')
  const z = [{ name: 'README.txt', data: TE.encode(README) }]; steps.forEach((s, i) => z.push({ name: `parcel/${i + 1}.json`, data: s.bytes }, { name: `parcel/${i + 1}.sig`, data: s.sig })); if (extra) z.push({ name: 'parcel/cover.jpg', data: extra }); for (const f of files) z.push({ name: 'files/' + f.name, data: f.data })
  return B.join(pic, await B.zip(z), 'after')
}
export async function pack ({ files, title, message, by, cover = null, at = new Date().toISOString().slice(0, 19) + 'Z' }, draw, key) {
  files = safeNames(files); if (!files.length) throw Error('Add a file first.'); const list = []; for (const f of files) list.push({ name: f.name, size: f.data.length, sha256: await sha(f.data) })
  const step = { format: FORMAT, step: 1, kind: 'made', title: clean(title, 80), message: clean(message, 600), by: clean(by, 60), at, files: list, cover: cover ? await sha(cover) : null, previous: null }
  if (!step.title) throw Error('Give the parcel a name first.'); return close([{ step }], files, cover, draw, key)
}
export async function add (bytes, { kind, message, by, at = new Date().toISOString().slice(0, 19) + 'Z' }, draw, key) {   // the next step, on a parcel that is whole
  const p = await open(bytes); if (!p.whole) throw Error('This parcel does not pass the checks, so nothing can be added to it.'); if (!KINDS.slice(1).includes(kind)) throw Error('That is not a kind of step.'); if (p.steps.length >= 50) throw Error('A parcel takes up to 50 steps.')
  const files = []; for (const f of p.files) files.push({ name: f.name, data: await f.take() })
  const step = { format: FORMAT, step: p.steps.length + 1, kind, message: clean(message, 600), by: clean(by, 60), at, previous: await sha(p.steps.at(-1).bytes) }
  return close([...p.steps, { step }], files, p.cover, draw, key)
}
export async function open (b) {                             // reads and checks. Every problem is in `problems`, in words.
  const d = B.look(b); if (!d.zip) return null
  const by = new Map(), problems = [], names = d.zip.files; for (const f of names) { if (by.has(f.name)) problems.push(`Two files in the ZIP have the name ${f.name}.`); by.set(f.name, f) }
  if (!by.has('parcel/1.json')) return null
  const get = (n, most) => B.take(b, by.get(n), most), covered = new Set(['README.txt']), steps = []; let previous = null
  if (d.where !== 'after' || d.zip.start !== d.pictureEnd) problems.push('The ZIP is not directly behind the label.')
  if (d.zip.comment || d.zip.after) problems.push('There is something behind the ZIP.')
  for (let i = 1; by.has(`parcel/${i}.json`); i++) {
    if (i > 50) { problems.push('There are more than 50 steps.'); break }
    const j = `parcel/${i}.json`, s = `parcel/${i}.sig`; covered.add(j).add(s); let step, bytes, sig, good = false
    try { bytes = await get(j, 5e6); step = JSON.parse(TD.decode(bytes)) } catch { problems.push(`Step ${i} can not be read.`); break }
    if (step?.format !== FORMAT || step.step !== i || !(i === 1 ? step.kind === 'made' && Array.isArray(step.files) : KINDS.slice(1).includes(step.kind)) || ['by', 'at', 'message', ...(i === 1 ? ['title'] : [])].some(k => typeof step[k] !== 'string')) { problems.push(`Step ${i} is not in the format that this program knows.`); break }
    if (step.previous !== previous) problems.push(`Step ${i} does not belong to the step before it.`)
    try { sig = await get(s, 1e3); const { kty, crv, x, y } = step.key; good = await C.verify(SIG, await C.importKey('jwk', { kty, crv, x, y }, ALG, false, ['verify']), un64(TD.decode(sig)), bytes) } catch {}
    if (!good) problems.push(`The signature of step ${i} is not right.`)
    steps.push({ step, bytes, sig, good, fingerprint: good ? await fingerprint(step.key) : null }); previous = await sha(bytes)
  }
  if (!steps.length) return { steps, files: [], cover: null, problems, whole: false, label: false }
  const files = []; for (const f of steps[0].step.files) {
    const n = 'files/' + f?.name; covered.add(n); let state = 'missing', data; if (by.has(n)) { try { data = await get(n); state = data.length === f.size && await sha(data) === f.sha256 ? 'same' : 'changed' } catch { state = 'changed' } }
    if (state !== 'same') problems.push(`${f?.name} is ${state}.`); files.push({ name: String(f?.name), size: f?.size, state, take: () => get(n) })
  }
  let cover = null; if (steps[0].step.cover) { covered.add('parcel/cover.jpg'); try { cover = await get('parcel/cover.jpg', 2e7) } catch {} if (!cover || await sha(cover) !== steps[0].step.cover) problems.push('The cover picture is missing or changed.') }
  for (const n of by.keys()) if (!covered.has(n)) problems.push(`${n} is in the ZIP, and nobody signed it.`)
  try { if (TD.decode(await get('README.txt', 1e5)) !== README) problems.push('README.txt is not the one of this format.') } catch { problems.push('README.txt is missing or damaged.') }
  const label = d.pictureEnd ? await sha(b.subarray(0, d.pictureEnd)) === steps.at(-1).step.picture : false; if (!label) problems.push('The picture is not the label that was signed.')
  return { steps, files, cover, problems, label, whole: !problems.length }
}
