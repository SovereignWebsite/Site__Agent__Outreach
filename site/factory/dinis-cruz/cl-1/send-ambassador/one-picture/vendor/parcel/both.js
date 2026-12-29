// both.js: one file that is a picture and a ZIP at the same time.
// Copyright 2026 Dinis Cruz. Apache 2.0. No packages, for browsers and for Node 18 or later. An experiment, with no security review.
const TE = new TextEncoder(), TD = new TextDecoder(), V = b => new DataView(b.buffer, b.byteOffset, b.byteLength)
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length } return o }
const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n })
export function crc32 (b, c = 0) { c = ~c; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0 }
const pipe = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer())
export const LIMIT = 2 ** 31 - 1 - 64                       // more would need ZIP64, and a PNG part ends here too

// ---- the ZIP ----
const DAY = (2026 - 1980) << 9 | 1 << 5 | 1   // the same date in each file, so the same input gives the same bytes
export async function zip (files) {                          // files: [{ name, data }]
  const L = [], C = []; let at = 0; if (files.length > 65534) throw Error('Too many files for this small ZIP.')
  for (const { name, data } of files) {
    const n = TE.encode(name), z = await pipe(data, new CompressionStream('deflate-raw')), small = z.length < data.length, body = small ? z : data
    const h = new Uint8Array(30), v = V(h); v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x800, true); v.setUint16(8, small ? 8 : 0, true); v.setUint16(12, DAY, true); v.setUint32(14, crc32(data), true); v.setUint32(18, body.length, true); v.setUint32(22, data.length, true); v.setUint16(26, n.length, true)
    const c = new Uint8Array(46), w = V(c); w.setUint32(0, 0x02014b50, true); w.setUint16(4, 20, true); c.set(h.subarray(4, 28), 6); w.setUint32(42, at, true)
    L.push(h, n, body); C.push(c, n); at += 30 + n.length + body.length; if (at > LIMIT) throw Error('This is too large for a ZIP of this kind.')
  }
  const cd = cat(...C), e = new Uint8Array(22), v = V(e); v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, cd.length, true); v.setUint32(16, at, true)
  return cat(...L, cd, e)
}
export function directory (b) {                              // reads the list at the end of a ZIP, wherever the ZIP is in the file
  const v = V(b)
  for (let e = b.length - 22, low = Math.max(0, b.length - 22 - 65535); e >= low; e--) {
    if (v.getUint32(e, true) !== 0x06054b50) continue
    const count = v.getUint16(e + 10, true), size = v.getUint32(e + 12, true), said = v.getUint32(e + 16, true), comment = v.getUint16(e + 20, true), cd = e - size, shift = cd - said
    if (cd < 0 || shift < 0 || e + 22 + comment > b.length || said === 0xFFFFFFFF) continue
    const files = []; let p = cd, ok = true
    for (let i = 0; i < count; i++) {
      if (p + 46 > e || v.getUint32(p, true) !== 0x02014b50) { ok = false; break }
      const nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true)
      files.push({ name: TD.decode(b.subarray(p + 46, p + 46 + nl)), flags: v.getUint16(p + 8, true), method: v.getUint16(p + 10, true), crc: v.getUint32(p + 16, true), packed: v.getUint32(p + 20, true), size: v.getUint32(p + 24, true), at: v.getUint32(p + 42, true) + shift, entry: p }); p += 46 + nl + xl + cl
    }
    if (ok && p === e) return { files, cd, end: e, shift, comment, after: b.length - e - 22 - comment, start: files.length ? Math.min(...files.map(f => f.at)) : cd }
  }
  return null
}
export async function take (b, f, most = 5e8) {              // one file out of the ZIP
  const v = V(b); if (f.flags & 1) throw Error('This file is encrypted, and this program does not open it.')
  if (f.at + 30 > b.length || v.getUint32(f.at, true) !== 0x04034b50) throw Error('The list points to a wrong place.')
  if (f.size > most) throw Error('This file is too large for this program.')
  const p = f.at + 30 + v.getUint16(f.at + 26, true) + v.getUint16(f.at + 28, true), z = b.subarray(p, p + f.packed); let d
  if (f.method === 0) d = z.slice()
  else if (f.method === 8) {                                 // stops when there is more than the list says
    const r = new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), a = []; let n = 0
    for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > f.size) { r.cancel().catch(() => {}); throw Error('This file is larger than the list says.') } a.push(value) } d = cat(...a)
  } else throw Error('This way to compress is not known here.')
  if (d.length !== f.size || crc32(d) !== f.crc) throw Error('This file is damaged.')
  return d
}
export function move (z, by, comment = 0) {                  // the same ZIP, for a place that is `by` bytes later, with room for bytes behind it
  const d = directory(z); if (!d) throw Error('That is not a ZIP that this program can read.')
  if (d.shift || d.start || d.comment || d.after) throw Error('That ZIP has something before or behind it. Please make it new.')
  if (z.length + by > LIMIT) throw Error('Together they are too large.')
  const o = z.slice(), v = V(o); for (const f of d.files) v.setUint32(f.entry + 42, f.at + by, true)
  v.setUint32(d.end + 16, d.cd + by, true); v.setUint16(d.end + 20, comment, true); return o
}

export function plain (b) {                                  // only the ZIP, with nothing before or behind it, for programs that look at the first bytes
  const d = directory(b); if (!d || !d.files.length) throw Error('There is no ZIP in this file.')
  const o = b.slice(d.start, d.end + 22), v = V(o); for (const f of d.files) v.setUint32(f.entry - d.start + 42, f.at - d.start, true)
  v.setUint32(d.end - d.start + 16, d.cd - d.start, true); v.setUint16(d.end - d.start + 20, 0, true); return o
}

// ---- the picture ----
export function kind (b) {
  if (b[0] === 0x89 && b[1] === 80 && b[2] === 78 && b[3] === 71) return 'png'
  if (b[0] === 0xFF && b[1] === 0xD8) return 'jpeg'
  const t = TD.decode(b.subarray(0, 12)); if (t.startsWith('GIF8')) return 'gif'
  if (t.startsWith('RIFF') && t.endsWith('WEBP')) return 'webp'
  return 'other'
}
export function pictureEnd (b) {                             // where the picture ends, so we know what is behind it
  const k = kind(b), v = V(b)
  if (k === 'png') { let p = 8; while (p + 12 <= b.length) { const n = v.getUint32(p), t = TD.decode(b.subarray(p + 4, p + 8)); p += 12 + n; if (t === 'IEND') return p } return null }
  if (k === 'webp') { const n = 8 + v.getUint32(4, true); return n <= b.length ? n : null }
  if (k === 'jpeg') {
    let p = 2
    while (p + 2 <= b.length) {
      if (b[p] !== 0xFF) return null
      const m = b[p + 1]; if (m === 0xFF) { p++; continue } if (m === 0xD9) return p + 2
      if (p + 4 > b.length) return null
      p += 2 + v.getUint16(p + 2); if (m === 0xDA) while (p + 1 < b.length && !(b[p] === 0xFF && b[p + 1] !== 0 && !(b[p + 1] >= 0xD0 && b[p + 1] <= 0xD7))) p++
    } return null
  }
  if (k === 'gif') {
    let p = 13 + (b[10] & 128 ? 3 << (b[10] & 7) + 1 : 0); const sub = () => { while (b[p]) p += 1 + b[p]; p++ }
    while (p < b.length) { const t = b[p]; if (t === 0x3B) return p + 1; if (t === 0x21) { p += 2; sub() } else if (t === 0x2C) { p += 10 + (b[p + 9] & 128 ? 3 << (b[p + 9] & 7) + 1 : 0) + 1; sub() } else return null }
  } return null
}
const NAME = { png: 'ziPp', webp: 'zipP' }
// how: 'after' puts the ZIP behind the picture. 'inside' puts it in a part of the picture, so nothing is behind the end.
export function join (pic, z, how = 'after') {
  const k = kind(pic), e = pictureEnd(pic); if (k === 'other' || !e) throw Error('That is not a complete PNG, JPEG, WebP or GIF.')
  pic = pic.subarray(0, e); if (how === 'after') return cat(pic, move(z, e))
  if (k === 'png') { const p = e - 12, n = new Uint8Array(4), c = new Uint8Array(4), body = cat(TE.encode(NAME.png), move(z, p + 8, 16)); V(n).setUint32(0, z.length); V(c).setUint32(0, crc32(body)); return cat(pic.subarray(0, p), n, body, c, pic.subarray(p)) }
  if (k === 'webp') { const odd = z.length & 1, h = cat(TE.encode(NAME.webp), new Uint8Array(4)), o = cat(pic, h, move(z, e + 8, odd), new Uint8Array(odd)); V(o).setUint32(e + 4, z.length, true); V(o).setUint32(4, o.length - 8, true); return o }
  if (k === 'jpeg') { const rest = pic.length - 2; if (z.length > 65533) throw Error('One part of a JPEG holds 65,533 bytes, and this ZIP has more.'); if (rest > 65535) throw Error('This JPEG is too large for a ZIP inside: at most 65,537 bytes.'); return cat(pic.subarray(0, 2), new Uint8Array([0xFF, 0xFE, z.length + 2 >> 8, z.length + 2 & 255]), move(z, 6, rest), pic.subarray(2)) }
  throw Error('A GIF cuts its notes in pieces of 255 bytes, so a ZIP goes only behind it.')
}
export function look (b) {                                   // what is in this file?
  const k = kind(b), end = k === 'other' ? null : pictureEnd(b), d = directory(b); let where = null
  if (d) where = k === 'other' ? 'alone' : end == null ? 'unknown' : d.start >= end ? 'after' : 'inside'
  return { kind: k, size: b.length, pictureEnd: end, zip: d, where, counted: d ? d.shift ? 'from the start of the ZIP' : 'from the start of the file' : null }
}
