const { execFileSync } = require('node:child_process');
const { edit, fps } = require('./timeline.cjs');

// Place the sound from each performance on the same frame boundaries as the picture.
// Lower the backing under speech and leave a pocket of silence for the joke.
function mix(ep) {
  const performance = edit.cuts.filter((c) => c[2] === 'cast');
  const music =
    '[0:a]atrim=end=30,asetpts=PTS-STARTPTS,aresample=48000,afade=in:d=0.05,afade=out:st=29.32:d=0.65';
  const filters = [],
    args = ['-i', 'assets/score.flac'];
  if (ep === 4) {
    args.push('-i', 'assets/cast.mp4');
    const count = performance.length;
    const names = performance.map((_, i) => '[p' + i + ']').join('');
    filters.push('[1:a]aresample=48000,asplit=' + count + names);
    for (const [i, [a, b, , offset]] of performance.entries()) {
      const length = (b - a) / fps;
      filters.push(
        '[p' +
          i +
          ']atrim=start=' +
          offset / fps +
          ':duration=' +
          length +
          ',asetpts=PTS-STARTPTS,afade=in:d=0.012,afade=out:st=' +
          (length - 0.045) +
          ':d=0.045,adelay=' +
          Math.round((a * 1000) / fps) +
          ':all=1[d' +
          i +
          ']',
      );
    }
    filters.push(
      performance.map((_, i) => '[d' + i + ']').join('') +
        'amix=inputs=' +
        count +
        ':normalize=0,loudnorm=I=-16:TP=-3:LRA=7,aresample=48000[words]',
    );
    const rise = (t) => 'clip((t-' + t + ')/0.14,0,1)';
    const level =
      '0.24+0.53*(' +
      [rise(4.4), '-' + rise(9.29), '+' + rise(13.25), '-' + rise(18.24), '+' + rise(24.33)].join('') +
      ')-0.215*(' +
      rise(20.2) +
      '-' +
      rise(22.91) +
      ')';
    filters.push(
      music + ",loudnorm=I=-18:TP=-3:LRA=7,aresample=48000,volume='" + level + "':eval=frame[bed]",
    );
    filters.push('[bed][words]amix=inputs=2:duration=first:normalize=0[joined]');
  } else filters.push(music + '[joined]');
  filters.push('[joined]loudnorm=I=-15.4:TP=-2:LRA=8,aresample=48000,apad,atrim=end=30[mix]');
  const file = 'out/' + ep + '-mix.wav';
  execFileSync('ffmpeg', [
    '-y',
    '-loglevel',
    'error',
    ...args,
    '-filter_complex',
    filters.join(';'),
    '-map',
    '[mix]',
    '-ac',
    '2',
    file,
  ]);
  return file;
}
module.exports = mix;
