import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
// Keep the personalized application intact when recovering the reference again.
const recoveryRoot = path.join(root, 'reference', 'recovered-source');
const read = name => JSON.parse(fs.readFileSync(path.join(root, 'reference', name), 'utf8'));
const js = read('main.c6aa6882.js.map');
const css = read('main.f981064e.css.map');
const files = {
  'components/InfoCard.js': 'src/components/InfoCard.jsx',
  'pages/Main.js': 'src/pages/Main.jsx',
  'pages/PageNotFound.js': 'src/pages/PageNotFound.jsx',
  'App.js': 'src/App.jsx',
  'index.js': 'src/index.jsx',
};

for (const [source, destination] of Object.entries(files)) {
  const i = js.sources.indexOf(source);
  if (i < 0 || !js.sourcesContent[i]) throw new Error(`Missing source: ${source}`);
  let text = js.sourcesContent[i];
  text = text.replace(/\bclass=/g, 'className=');
  if (source === 'App.js') {
    text = text.replace(/^import .*@vercel.*\r?\n/gm, '').replace(/^\s*<(Analytics|SpeedInsights) \/>\r?\n/gm, '');
  }
  const target = path.join(recoveryRoot, destination);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
}
const styleIndex = css.sources.indexOf('App.scss');
if (styleIndex < 0) throw new Error('Missing App.scss');
const styles = css.sourcesContent[styleIndex]
  .replace('@import "../node_modules/bootstrap/scss/bootstrap.scss";', '@import "bootstrap/scss/bootstrap";')
  .replace(/@import url\("https:\/\/fonts.googleapis.com[^\n]+\n/g, '')
  .replace('/* Fonts */', `/* Fonts — stored locally for reproducible rendering. */
@font-face {
  font-family: Poppins;
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('./assets/fonts/poppins-regular.ttf') format('truetype');
}
@font-face {
  font-family: Poppins;
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('./assets/fonts/poppins-bold.ttf') format('truetype');
}
@font-face {
  font-family: 'Space Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('./assets/fonts/space-mono-regular.ttf') format('truetype');
}`);
fs.writeFileSync(path.join(recoveryRoot, 'src/App.scss'), styles);
console.log('Recovered 5 React modules and App.scss into reference/recovered-source. Your portfolio was not modified.');
