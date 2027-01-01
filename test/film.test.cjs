const test = require('node:test'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const { edit, shotAt, frames, subtitles, cues, lessons } = require('../src/timeline.cjs');
test('every frame has one source and every cut is contiguous', () => {
  let at = 0,
    performance = 0;
  for (const [a, b, kind, offset] of edit.cuts) {
    assert.equal(a, at);
    assert(b > a);
    at = b;
    if (kind === 'cast') {
      assert.equal(offset, performance);
      performance += b - a;
    }
  }
  assert.equal(at, frames);
  assert.equal(performance, 450);
  for (let f = 0; f < frames; f++) {
    const shot = shotAt(f);
    assert(shot.start <= f && shot.stop > f);
    if (shot.kind === 'cast') assert(shot.source < 450);
  }
  assert.throws(() => shotAt(900));
  assert.equal(shotAt(735).kind, 'end');
});
test('captions do not collide and prompts have time to read', () => {
  for (const n of [1, 2, 3, 4]) {
    let at = 0;
    for (const [start, end, text] of cues(n)) {
      assert(start >= at && end > start && end <= frames && text.trim().length > 0);
      at = end;
    }
    assert.equal(at, 900);
    assert(cues(n).at(-1)[0] <= 735);
    assert.match(subtitles(n, true), /^WEBVTT/);
    assert.match(subtitles(n, false), /00:00:30,000/);
  }
});
test('all named screens and film sources exist', () => {
  const files = ['white.png', 'mark.png', 'cast.mp4', 'score.flac', 'lessons/53.png', 'lessons/78.png'];
  for (const c of ['Cream', 'Pink', 'Mint']) files.push('site/live-' + c + '.png');
  for (const [, id] of Object.values(lessons).flat()) {
    if (id !== 'card') files.push('lessons/' + id + (typeof id === 'number' ? '.png' : '.mp4'));
  }
  for (const f of files) assert(fs.statSync('assets/' + f).size > 0, f);
});
test('the QR target is a public HTTPS page without credentials', () => {
  const u = new URL(edit.shop);
  assert.equal(u.protocol, 'https:');
  assert(!u.hostname.startsWith('preview--'));
  assert.equal(u.username + u.password + u.search + u.hash, '');
});
