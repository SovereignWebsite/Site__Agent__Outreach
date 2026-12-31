// make-round.mjs: makes one picture from a plan in JSON, in Chromium, with the label of the page.
// node make-round.mjs plan.json folder     the plan holds the words of the locked parts, so it stays out of Git
// plan: { name, title, by, look, message, files: [paths], ask, parts: [{ says, to: [paths of public keys] or null, message, files, ask }], sign: path of a PEM, answerTo: path of a public key }
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync } from 'node:fs'; import { dirname, join, basename, extname } from 'node:path'; import { fileURLToPath } from 'node:url'; import { createServer } from 'node:http'; import { createPrivateKey } from 'node:crypto'
import { readPublicKey, publicKeyText } from './vendor/send-v0.1.3/send/send-keys.js'
const { chromium } = createRequire(import.meta.url)('playwright'), here = dirname(fileURLToPath(import.meta.url)), [planFile, out] = process.argv.slice(2), plan = JSON.parse(readFileSync(planFile, 'utf8')), TYPE = { '.js': 'text/javascript', '.mjs': 'text/javascript' }
const file = f => ({ name: basename(f), data: readFileSync(f).toString('base64') }), pub = async f => publicKeyText((await readPublicKey(readFileSync(f, 'utf8'))).publicKey)
const p = { ...plan, sign: createPrivateKey(readFileSync(plan.sign)).export({ format: 'jwk' }), answerTo: await pub(plan.answerTo), files: (plan.files ?? []).map(file), cover: plan.cover ? readFileSync(plan.cover).toString('base64') : null, parts: [] }
for (const x of plan.parts) p.parts.push({ ...x, to: x.to ? await Promise.all(x.to.map(pub)) : null, files: (x.files ?? []).map(file) })
const server = createServer((q, r) => { try { const f = join(here, new URL(q.url, 'http://x').pathname); r.setHeader('content-type', TYPE[extname(f)] ?? 'text/plain'); r.end(readFileSync(f)) } catch { r.statusCode = 404; r.end() } }).listen(0, '127.0.0.1')
const b = await chromium.launch(), page = await b.newPage(); await page.goto(`http://127.0.0.1:${server.address().port}/build.mjs`)
const made = await page.evaluate(async p => {
  const O = await import('/one-picture.js'), { drawLabel, drawKey } = await import('/label.js'), un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), b64 = b => { let s = ''; for (let i = 0; i < b.length; i += 9e3) s += String.fromCharCode(...b.subarray(i, i + 9e3)); return btoa(s) }, ALG = { name: 'ECDSA', namedCurve: 'P-256' }, files = l => l.map(f => ({ name: f.name, data: un(f.data) })), { d, ...open } = p.sign
  const key = { privateKey: await crypto.subtle.importKey('jwk', p.sign, ALG, false, ['sign']), publicKey: await crypto.subtle.importKey('jwk', open, ALG, true, ['verify']) }, cover = p.cover ? un(p.cover) : null
  const m = await O.make({ ...p, cover, files: files(p.files), parts: p.parts.map(x => ({ ...x, files: files(x.files) })) }, (step, page) => drawLabel(step, page, cover), key), r = { [p.name + '.png']: b64(m.picture) }
  for (const k of m.keys) r[`${p.name}-key-${k.part}.png`] = b64(await O.keyPicture(k, await drawKey(k.says, p.by, k.id))); return r
}, p)
for (const [n, v] of Object.entries(made)) { writeFileSync(join(out, n), Buffer.from(v, 'base64')); console.log(join(out, n)) } await b.close(); server.close()
