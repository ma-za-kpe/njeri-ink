const { execFileSync } = require('node:child_process');
const fs = require('node:fs'),
  assert = require('node:assert/strict');
const { edit, subtitles } = require('../src/timeline.cjs');
const jsQR = require('jsqr');
const ep = Number(process.argv[2] || 4);
assert([1, 2, 3, 4].includes(ep));
const file = 'out/' + ep + '.mp4';
const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', file]));
const [video, audio] = info.streams;
assert.deepEqual(
  [video.codec_name, video.width, video.height, video.nb_frames, video.pix_fmt, video.r_frame_rate],
  ['h264', 1080, 1920, '900', 'yuv420p', '30/1'],
);
assert.equal(audio.codec_name, 'aac');
assert.equal(audio.sample_rate, '48000');
for (const s of [video, audio])
  assert(Math.abs(Number(s.duration) - 30) < 0.04 && Number(s.start_time) === 0);
assert.equal(fs.readFileSync('out/' + ep + '.vtt', 'utf8'), subtitles(ep, true));
assert.equal(fs.readFileSync('out/' + ep + '.srt', 'utf8'), subtitles(ep));
function scan(width, time) {
  const pixels = execFileSync(
    'ffmpeg',
    [
      '-v',
      'error',
      '-ss',
      String(time),
      '-i',
      file,
      '-vf',
      'scale=' + width + ':-2',
      '-frames:v',
      '1',
      '-pix_fmt',
      'rgba',
      '-f',
      'rawvideo',
      '-',
    ],
    { maxBuffer: 10_000_000 },
  );
  const code = jsQR(new Uint8ClampedArray(pixels), width, (width * 16) / 9);
  assert.equal(code?.data, edit.shop, 'Unreadable or incorrect QR at ' + time + 's, width ' + width);
}
if (ep === 4) for (const width of [1080, 360]) for (const time of [24.65, 27, 29.85]) scan(width, time);
execFileSync('ffmpeg', ['-v', 'error', '-xerror', '-i', file, '-f', 'null', '-']);
console.log(
  'Verified',
  file,
  'at 30 fps with two caption files.' + (ep === 4 ? ' Six QR checks passed.' : ''),
);
