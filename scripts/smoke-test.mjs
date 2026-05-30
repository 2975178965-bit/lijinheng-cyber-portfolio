import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile('index.html', 'utf8');
const css = await readFile('src/styles.css', 'utf8');
const js = await readFile('src/main.js', 'utf8');

[
  '李金恒',
  '莆田学院物联网工程专业',
  '技能栈',
  '项目展示',
  '家教服务',
  '照片轮播',
  '抖音主页',
  'GitHub',
  'lolljh@qq.com',
].forEach((text) => {
  assert.ok(html.includes(text), `index.html should include ${text}`);
});

assert.ok(css.includes('--cyan'), 'cyber theme should define cyan neon color');
assert.ok(css.includes('scanline'), 'cyber theme should include scanline effect');
assert.ok(js.includes('photos'), 'carousel script should define photos');

console.log('Smoke test passed.');
