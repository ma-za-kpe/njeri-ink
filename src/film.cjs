const fs = require('node:fs'),
  { execFileSync, spawn } = require('node:child_process'),
  { once } = require('node:events');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const { frames, lessons, subtitles } = require('./timeline.cjs');
const ep = Number(process.argv[2] || 4);
const proof = process.argv[3] === 'proof';
if (![1, 2, 3, 4].includes(ep)) throw Error('Choose an episode number from 1 to 4.');
function unpack(name, src) {
  const dir = 'out/' + name;
  fs.mkdirSync(dir, { recursive: true });
  execFileSync('ffmpeg', [
    '-y',
    '-loglevel',
    'error',
    '-i',
    src,
    '-an',
    '-vf',
    'setpts=PTS-STARTPTS',
    '-fps_mode',
    'passthrough',
    '-q:v',
    '2',
    '-threads',
    '3',
    dir + '/%03d.jpg',
  ]);
}
async function run() {
  fs.mkdirSync('out', { recursive: true });
  for (const [family, id] of [
    ['barlow-condensed', 'Display'],
    ['dm-sans', 'Body'],
  ]) {
    const p = 'node_modules/@fontsource/' + family + '/files/' + family + '-latin-900-normal.woff2';
    if (!GlobalFonts.registerFromPath(p, id)) throw Error('Could not register ' + family);
  }
  const beats = lessons[ep];
  if (ep === 4) unpack('cast', 'assets/cast.mp4');
  else
    for (const id of new Set(beats.map((b) => b[1]).filter((i) => /^m\d+$/.test(i))))
      unpack(id, 'assets/lessons/' + id + '.mp4');
  const c = createCanvas(1080, 1920);
  const drawing = require('./lesson-drawing.cjs')(ep, beats, c.getContext('2d'));
  const draw =
    ep === 4
      ? require('./finale.cjs')(drawing)
      : (f) =>
          drawing.paint(
            beats.findLastIndex((b) => f >= b[0] * 30),
            f / 30,
          );
  fs.writeFileSync('out/' + ep + '.srt', subtitles(ep));
  fs.writeFileSync('out/' + ep + '.vtt', subtitles(ep, true));
  if (proof) {
    const samples =
      ep === 4
        ? [13, 52, 91, 120, 155, 203, 251, 307, 364, 430, 470, 513, 565, 624, 668, 711, 773, 898]
        : beats.map(([s], i) => Math.round(15 * (s + (beats[i + 1]?.[0] ?? 30))));
    const w = ep === 4 ? 6 : 4;
    const page = createCanvas(w * 239, 424 * Math.ceil(samples.length / w));
    for (const [i, f] of samples.entries()) {
      await draw(f);
      page.getContext('2d').drawImage(c, 239 * (i % w), Math.floor(i / w) * 424, 238, 423);
    }
    fs.writeFileSync('out/' + ep + '-proof.jpg', page.toBuffer('image/jpeg', 89));
    return;
  }
  const wav = require('./mix.cjs')(ep);
  const ff = spawn(
    'ffmpeg',
    [
      '-nostdin',
      '-y',
      '-v',
      'error',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgba',
      '-s',
      '1080x1920',
      '-r',
      '30',
      '-i',
      'pipe:0',
      '-i',
      wav,
      '-map',
      '0:v',
      '-map',
      '1:a',
      '-map_metadata',
      '-1',
      '-vf',
      'scale=out_color_matrix=bt709,format=yuv420p',
      '-c:v',
      'libx264',
      '-crf',
      '18',
      '-threads',
      '5',
      '-preset',
      'veryfast',
      '-color_primaries',
      'bt709',
      '-color_trc',
      'bt709',
      '-colorspace',
      'bt709',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-movflags',
      '+faststart',
      '-t',
      '30',
      'out/' + ep + '.mp4',
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  const done = once(ff, 'close');
  try {
    for (let f = 0; f < frames; f++) {
      await draw(f);
      if (!ff.stdin.write(Buffer.from(c.data()))) await once(ff.stdin, 'drain');
    }
  } finally {
    ff.stdin.end();
  }
  if ((await done)[0] !== 0) throw Error('Encoding failed');
  console.log('Wrote out/' + ep + '.mp4');
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
