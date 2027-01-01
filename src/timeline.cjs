const edit = require('./edit.json');
const lessons = require('./lessons.cjs');
const fps = 30,
  frames = 900;
function shotAt(f) {
  if (!Number.isInteger(f) || f < 0 || f >= frames) throw RangeError('Frame outside the edit');
  const [start, stop, kind, offset = 0] = edit.cuts.find(([a, b]) => a <= f && f < b);
  return { kind, start, stop, local: f - start, source: offset + f - start };
}
function cues(n) {
  if (n === 4)
    return [
      ...edit.captions,
      [735, 900, edit.question + ' ' + edit.answer + '\n' + edit.prompt + ' ' + edit.brandUrl],
    ];
  return lessons[n].map(([t, id, , title, line], i) => [
    t * fps,
    (lessons[n][i + 1]?.[0] ?? 30) * fps,
    title.replaceAll('|', ' ') + '\n' + (id === 'card' ? edit.brandUrl : line),
  ]);
}
function subtitles(n, web = false) {
  const tc = (f) =>
    new Date(Math.round((f * 1000) / fps))
      .toISOString()
      .slice(11, 23)
      .replace('.', web ? '.' : ',');
  return (
    (web ? 'WEBVTT\n\n' : '') +
    cues(n)
      .map(([a, b, text], i) => [i + 1, tc(a) + ' --> ' + tc(b), text, ''].join('\n'))
      .join('\n')
  );
}
module.exports = { edit, lessons, shotAt, cues, subtitles, fps, frames };
