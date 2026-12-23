// src/*.js 와 page.html, style.css 를 합쳐 index.html 하나로 만든다:  node build.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const D = path.dirname(fileURLToPath(import.meta.url)), S = path.join(D, 'src'), rd = (f) => fs.readFileSync(path.join(S, f), 'utf8');
const js = fs.readdirSync(S).filter((f) => /^\d\d-.*\.js$/.test(f)).sort().map((f) => `// ##### ${f}\n${rd(f)}`).join('\n');
const out = rd('page.html').replace('/*STYLE*/', () => rd('style.css')).replace('/*SCRIPT*/', () => js);
fs.writeFileSync(path.join(D, 'index.html'), out); console.log('index.html', (out.length / 1024).toFixed(0) + ' KB');
