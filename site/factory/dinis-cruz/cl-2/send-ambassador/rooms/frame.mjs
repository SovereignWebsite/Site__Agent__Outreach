// frame.mjs: takes the top menu, the foot, the evening scene and the styles from the live send.sgit.ai into lib/send/, so that a room looks like the rest of that site.
// node frame.mjs: takes them again. node frame.mjs --check: says whether the site has changed since. Then run build.mjs.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
const SITE = 'https://send.sgit.ai', FROM = SITE + '/use-cases/brief-a-board/', out = join(dirname(fileURLToPath(import.meta.url)), 'lib/send')
const get = u => execFileSync('curl', ['-sSf', '--max-time', '30', u], { encoding: 'utf8', maxBuffer: 1 << 26 })
const must = (what, x) => { if (!x) throw Error('the page of the site has changed: no ' + what); return x }, cut = (s, a, b, what) => { const i = s.indexOf(a), j = s.indexOf(b, i); must(what, i >= 0 && j > i); return s.slice(i, j + b.length) }
const drop = (s, re, to, what) => { must(what, re.test(s)); return s.replace(re, to) }
const page = get(FROM), css = n => get(SITE + must(n, page.match(new RegExp(`href="([^"]*/assets/${n})"`)))[1])
const version = must('version', page.match(/data-version="([^"]+)"/))[1], away = s => s.replace(/(href)="\//g, `$1="${SITE}/`)
let top = cut(page, '<header class="sg-header">', '</header>', 'header'), foot = cut(page, '<footer class="sg-footer">', '</footer>', 'footer')
top = drop(top, /<a class="sg-badge ver"[^>]*>.*?<\/a>/s, '<span class="sg-badge ver"><b>demo</b></span>', 'version badge')                 // the version is the site's, not the demo's
top = drop(top, /<div class="sg-lang".*?<\/div>\n?/s, '', 'language')                                                                       // a room speaks English only
foot = drop(foot, /<p class="counts">.*?<\/p>/s, '<p class="counts">This demo counts nothing and sends nothing.</p>', 'line about counting')
foot = drop(foot, /<p>Nothing illegal.*?<\/p>/s, '<!-- about -->', 'line about the site'); foot = drop(foot, /<p>(?:(?!<\/p>).)*?(Part of the sgit\.ai network)/s, '<p>$1', 'network')
const js = n => get(SITE + must(n, page.match(new RegExp(`src="([^"]*/assets/${n})"`)))[1])                                                  // the files that the page itself uses: /assets/ without a number can be older
let nav = js('nav.js'); const end = nav.indexOf('\n}())'); must('end of the menu', end > 0); nav = nav.slice(0, end + 6)                       // what comes after it is the persona, feedback and counting of the site
nav = drop(nav, /^.*import\('[^']*rest\.js'\).*\n/m, '', 'rest.js'); must('menu alone', !/import\(|localStorage/.test(nav))
const files = { 'frame.json': JSON.stringify({ from: FROM, version, top: away(top), foot: away(foot), scene: cut(page, '<svg class="h-scene"', '</svg>', 'scene') }, null, 1) + '\n', 'nav.js': nav, 'theme.js': get(SITE + '/assets/theme.js'), 'icon.svg': get(SITE + '/assets/icon.svg'), 'themes.css': css('themes.css'), 'site.css': css('site.css'), 'product.css': css('product.css') }
mkdirSync(out, { recursive: true }); let bad = 0
for (const [f, s] of Object.entries(files)) { const p = join(out, f), same = existsSync(p) && readFileSync(p, 'utf8') === s; if (process.argv[2] !== '--check') writeFileSync(p, s); else if (!same) { console.log('changed on the site: ' + f); bad++ } }
console.log(`${FROM} at ${version}${bad ? '' : ': the same as here'}`); process.exit(bad ? 1 : 0)
