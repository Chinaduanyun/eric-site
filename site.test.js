import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

for (const [lang, file] of [
  ['zh-CN', 'index.html'],
  ['en', 'en.html'],
]) {
  const html = readFileSync(`dist/${file}`, 'utf8');
  test(`${lang}: static content, anchors and localized profile`, () => {
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.doesNotMatch(html, /undefined|\[object Object\]|\bnull\b/);
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const id of ['home', 'career', 'vibe-coding', 'awards', 'ai-tools', 'contact']) {
      assert.ok(ids.includes(id) && html.includes(`href="#${id}"`));
    }
    assert.equal(html.match(/<h1>/g).length, 1);
    assert.equal(html.match(/<details/g).length, 20);
    assert.ok(html.includes('202410363734.X'));
    assert.equal(html.split('class="tools"')[1].split('</section>')[0].match(/<a /g).length, 13);
  });
  test(`${lang}: offline links, distinct project galleries and image budget`, () => {
    const files = [...html.matchAll(/ (?:src|href)="([^"#:]+)"/g)].map((match) => match[1]);
    const series = [...html.matchAll(/data-series="([^"]+)"/g)].map((match) => match[1].split(' '));
    assert.deepEqual(
      series.map((images) => images.length),
      [2, 3, 1, 3, 1, 4],
    );
    assert.deepEqual(series[1], ['miracle-question', 'scene-flow', 'dialogue-flow']);
    assert.equal(html.match(/class="lens-note"/g).length, 3);
    assert.doesNotMatch(html, /GESTALT|id="experiment"|save-print|<canvas/i);
    assert.equal(new Set(series.flat()).size, series.flat().length);
    for (const image of series.flat()) files.push(`media/${image}.webp`);
    for (const [, image] of html.matchAll(/(media\/[^\s"]+\.webp) \d+w/g)) files.push(image);
    for (const path of files) assert.ok(statSync(join('dist', path)).isFile(), path);
    assert.equal(html.match(/loading="lazy"/g).length, 7);
    assert.equal(html.match(/<template id="chapter-/g).length, series.length);
    for (const id of ['focus-mode', 'verso', 'copy', 'next-work']) assert.ok(html.includes(`id="${id}"`));
    const coverBytes = ['front', 'land'].reduce((n, key) => n + statSync(`dist/media/${key}.webp`).size, 0);
    assert.ok(coverBytes < 280000);
    assert.ok(statSync('dist/media/eric-760.webp').size < 100000);
    const scripts = files.filter((path) => path.endsWith('.js'));
    assert.ok(scripts.reduce((n, path) => n + statSync(join('dist', path)).size, 0) < 12000);
    for (const image of readdirSync('dist/media')) assert.ok(files.includes(`media/${image}`), image);
  });
}
