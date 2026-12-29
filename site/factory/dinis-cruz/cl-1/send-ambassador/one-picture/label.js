// label.js: draws what one sees in the chat. It says who it is from, what is inside, what is locked, and how to open it. Apache 2.0.
import { modules } from './vendor/send-v0.1.3/send/send-qr.js'
import { HOME } from './one-picture.js'
export const COLOURS = { teal: ['#0E3A4A', '#0B7570', '#5CD6C4'], plum: ['#4A1836', '#8A2F5C', '#FFB08A'], moss: ['#1D4A2C', '#2F6B3E', '#F4D35E'], ink: ['#101A33', '#334A8A', '#A9C4FF'] }
const F = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', INK = '#14212B', SOFT = '#4B5468', W = 1200, P = 70
const png = c => new Promise(r => c.toBlob(async b => r(new Uint8Array(await b.arrayBuffer())), 'image/png'))
export const size = n => n < 1e3 ? `${n} bytes` : n < 1e6 ? `${Math.round(n / 1e3)} KB` : `${(n / 1e6).toFixed(1)} MB`
const wrap = (g, t, w, max) => { const out = []; for (const par of t.split('\n')) { let l = ''; for (let x of par.split(/\s+/)) { while (g.measureText(x).width > w) { let k = x.length; while (k > 1 && g.measureText(x.slice(0, k)).width > w) k--; if (l) out.push(l); l = ''; out.push(x.slice(0, k)); x = x.slice(k) } if (l && g.measureText(l + ' ' + x).width > w) { out.push(l); l = x } else l = l ? l + ' ' + x : x } out.push(l) } if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].replace(/.{0,2}$/, '') + '…' } return out }
const clip = (g, t, w) => { if (g.measureText(t).width <= w) return t; while (t && g.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…' }
function lock (g, x, y, k, body, bow, open = false) { g.save(); g.translate(x, y); g.scale(k, k); g.strokeStyle = bow; g.lineWidth = 6; g.beginPath(); g.moveTo(9, open ? 10 : 20); g.lineTo(9, 13); g.arc(22, 13, 13, Math.PI, 0); g.lineTo(35, 20); g.stroke(); g.fillStyle = body; g.beginPath(); g.roundRect(0, 18, 44, 34, 8); g.fill(); g.restore() }
function sheet (g, x, y, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, 30, 38, 5); g.fill(); g.fillStyle = '#fff'; for (const i of [0, 1, 2]) g.fillRect(x + 7, y + 10 + i * 8, i === 2 ? 10 : 16, 3) }
function qr (g, t, x, y, side) { const m = modules(t), s = side / (m.size + 4); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x, y, side, side, 14); g.fill(); g.fillStyle = INK; for (let r = 0; r < m.size; r++) for (let c = 0; c < m.size; c++) if (m.dark(r, c)) g.fillRect(x + (c + 2) * s, y + (r + 2) * s, s + .4, s + .4) }
function foot (g, y, dark, light, lines, agent) {
  g.fillStyle = dark; g.fillRect(0, y, W, 330); g.textBaseline = 'top'; g.fillStyle = '#fff'; g.font = `800 38px ${F}`; g.fillText('How to open it', P, y + 36)
  lines.forEach((l, i) => { g.fillStyle = light; g.beginPath(); g.arc(P + 20, y + 112 + i * 50, 19, 0, 7); g.fill(); g.fillStyle = dark; g.font = `800 25px ${F}`; g.textAlign = 'center'; g.fillText(i + 1, P + 20, y + 99 + i * 50); g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = `30px ${F}`; g.fillText(clip(g, l, 780), P + 56, y + 96 + i * 50) })
  g.fillStyle = light; g.font = `25px ${F}`; g.fillText(clip(g, agent, 830), P, y + 266); qr(g, HOME + 'open/', W - P - 226, y + 46, 226)
}
/** The label of a picture. step is the signed step without its hash, page is page.json, cover is a JPEG or null. */
export async function drawLabel (step, page, cover) {
  const [dark, mid, light] = COLOURS[page.look] ?? COLOURS.teal, c = document.createElement('canvas'), g = c.getContext('2d'), w = W - 2 * P, pic = cover ? await createImageBitmap(new Blob([cover])) : null
  const files = page.files, locked = page.locked ?? [], top = pic ? 470 : 0, rows = []
  g.font = `800 66px ${F}`; const title = wrap(g, step.title, w, 2); g.font = `35px ${F}`; const words = step.message ? wrap(g, step.message, w, 7) : []
  if (files.length) rows.push(['open', files.length === 1 ? files[0] : `${files.length} files for everybody who has this picture`])
  const about = l => size(step.files.find(f => f.name === l.file)?.size ?? 0)
  for (const l of locked.slice(0, 5)) rows.push(['locked', `${clip(g, l.says, 440)} · ${l.keys ? `${l.keys.length === 1 ? 'one key' : l.keys.length + ' keys'}` : 'key comes another way'} · ${about(l)}`]); if (locked.length > 5) rows.push(['locked', `and ${locked.length - 5} more locked parts`])
  const body = top + 128, h = body + title.length * 76 + 18 + words.length * 48 + 34 + (rows.length ? rows.length * 62 + 44 + 40 : 0) + 330
  c.width = W; c.height = h; g.fillStyle = '#FFFDF8'; g.fillRect(0, 0, W, h); if (pic) { const s = Math.max(W / pic.width, top / pic.height); g.save(); g.beginPath(); g.rect(0, 0, W, top); g.clip(); g.drawImage(pic, (W - pic.width * s) / 2, (top - pic.height * s) / 2, pic.width * s, pic.height * s); g.restore() }
  g.fillStyle = mid; g.fillRect(0, top, W, 84); g.textBaseline = 'top'; g.fillStyle = '#fff'; g.font = `700 34px ${F}`; g.fillText(clip(g, `From ${step.by || 'somebody with no name'}`, w - 260), P, top + 24); g.textAlign = 'right'; g.fillText(step.at.slice(0, 10), W - P, top + 24); g.textAlign = 'left'
  let y = body; g.fillStyle = INK; g.font = `800 66px ${F}`; for (const l of title) { g.fillText(l, P, y); y += 76 } y += 18; g.font = `35px ${F}`; for (const l of words) { g.fillText(l, P, y); y += 48 } y += 34
  if (rows.length) { g.fillStyle = '#EAF1F2'; g.beginPath(); g.roundRect(P, y, w, rows.length * 62 + 44, 20); g.fill(); y += 30; for (const [k, t] of rows) { if (k === 'open') sheet(g, P + 34, y, mid); else lock(g, P + 30, y - 4, .82, '#F6A623', dark); g.fillStyle = INK; g.font = `600 31px ${F}`; g.fillText(clip(g, t, w - 130), P + 94, y + 3); y += 62 } }
  foot(g, h - 330, dark, light, ['Save this picture as a file, not as a photo.', 'Open the address in the code on the right.', 'Drop the picture there. The page is inside it.'], 'For an agent: this PNG is also a ZIP. Start with files/START-HERE.txt'); return png(c)
}
/** The label of a key picture: small, and it says what it opens. */
export async function drawKey (says, by, id) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 900; c.height = 560; g.fillStyle = '#4A3203'; g.fillRect(0, 0, 900, 560); g.textBaseline = 'top'; g.strokeStyle = '#F6A623'; g.lineWidth = 34; g.beginPath(); g.arc(150, 140, 62, 0, 7); g.stroke(); g.beginPath(); g.moveTo(212, 140); g.lineTo(480, 140); g.moveTo(410, 140); g.lineTo(410, 205); g.moveTo(462, 140); g.lineTo(462, 190); g.stroke()
  g.fillStyle = '#fff'; g.font = `800 54px ${F}`; g.fillText('A key, and nothing else', 70, 262); g.font = `32px ${F}`; let y = 338; for (const l of wrap(g, `It opens "${says}", from ${by || 'somebody with no name'}. Send it another way than the picture that it belongs to.`, 760, 3)) { g.fillText(l, 70, y); y += 42 } g.fillStyle = '#FFD98C'; g.font = `26px ${F}`; g.fillText(`Belongs to ${id.slice(0, 4)} ${id.slice(4, 8)} · keep it as a file`, 70, 488); return png(c)
}
