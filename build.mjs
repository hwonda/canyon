// src/*.js 를 번호순으로 이어 붙여 three.js 와 함께 game.js 하나로 압축하고, page.html 과 style.css 로 index.html 을 만든다:  npm install && node build.mjs
// node build.mjs --dev 는 압축하지 않은 dev.html 을 만든다. 주소 끝에 ?dev 를 붙이면 콘솔에서 __ev('코드') 로 안쪽 값을 볼 수 있다.
import fs from 'fs'; import path from 'path'; import { createHash } from 'crypto'; import { fileURLToPath } from 'url';
const D = path.dirname(fileURLToPath(import.meta.url)), S = path.join(D, 'src'), rd = (f) => fs.readFileSync(path.join(S, f), 'utf8'), kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(0) + ' KB';
const js = fs.readdirSync(S).filter((f) => /^\d\d-.*\.js$/.test(f)).sort().map((f) => `// ##### ${f}\n${rd(f)}`).join('\n');
const page = (script, css) => rd('page.html').replace('/*STYLE*/', () => css).replace('<!--SCRIPT-->', () => script);
if (process.argv.includes('--dev')) {
  const map = '<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js", "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/" } }</script>\n';
  const out = page(`${map}<script type="module">${js}</script>`, rd('style.css')); fs.writeFileSync(path.join(D, 'dev.html'), out); console.log('dev.html', kb(out));
} else {
  const { build, transform } = await import('esbuild');
  const src = js.replace(/^.*\/\/ @dev-only$/gm, ''); // eval would stop the names from being shortened
  const r = await build({ stdin: { contents: src, resolveDir: D, loader: 'js' }, bundle: true, minify: true, format: 'iife', target: 'es2021', charset: 'utf8', write: false, legalComments: 'none' });
  const code = '/* three.js r170, MIT License, Copyright 2010-2024 Three.js Authors */\n' + r.outputFiles[0].text, tag = createHash('sha1').update(code).digest('hex').slice(0, 8), css = (await transform(rd('style.css'), { loader: 'css', minify: true, charset: 'utf8' })).code;
  const out = page(`<script defer src="game.js?v=${tag}"></script>`, css); fs.writeFileSync(path.join(D, 'game.js'), code); fs.writeFileSync(path.join(D, 'index.html'), out); console.log('game.js', kb(code), ' index.html', kb(out));
}
