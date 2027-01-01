const { loadImage, createCanvas } = require('@napi-rs/canvas');
const { edit, shotAt } = require('./timeline.cjs');
const phone = require('./phone.cjs');
const QRCode = require('qrcode');
const blue = '#1212cd',
  paper = '#fff9e9',
  lime = '#d5fc31',
  pink = '#ffacd1',
  mint = '#91f4d5',
  ink = '#0c1030';
const ease = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
const choices = ['Cream', 'Pink', 'Mint'],
  inks = [paper, pink, mint];

function finale({ x, box, label, get, ray }) {
  let prev, last;
  function top(tag) {
    x.save();
    x.translate(55, 98);
    box(0, 0, 241, 78, 20, blue);
    x.drawImage(last, 17, 7, 204, 64);
    label(tag, 880, 42, 35, 595, paper, 'Body', 'right');
    x.restore();
  }
  function chip(txt, y, size, w, bg, fg, tilt = 0, cx = 515) {
    x.save();
    x.translate(cx, y);
    x.rotate(tilt);
    const h = size * 1.4;
    box(-w / 2 + 7, -h / 2 + 8, w, h, 14, ink);
    box(-w / 2, -h / 2, w, h, 14, bg);
    label(txt, 0, -2, size, w - 52, fg, 'Body');
    x.restore();
  }
  function realSite(t) {
    label('LIVE DEMO    /    NAIROBI, KE', 516, 1754, 31, 846, t, 'Body');
  }
  async function cast(f) {
    const n = Math.max(0, Math.round((f / 30 - 2 / 24) * 24));
    if (prev?.n !== n)
      prev = { n, img: await loadImage('out/cast/' + String(n + 1).padStart(3, '0') + '.jpg') };
    x.save();
    x.translate(-8.57, 0);
    x.scale(1920 / 1344, 1920 / 1344);
    x.drawImage(prev.img, 0, 0);
    if (n >= 68 && n <= 106) phone(x, await get('Cream'), n);
    x.restore();
    const shade = x.createLinearGradient(0, 0, 0, 1920);
    shade.addColorStop(0, '#070128a0');
    shade.addColorStop(0.22, '#07012800');
    shade.addColorStop(0.64, '#07012800');
    shade.addColorStop(1, '#080121a1');
    x.fillStyle = shade;
    x.fillRect(0, 0, 1080, 1920);
  }
  function punch(text, col, dt) {
    x.save();
    x.translate(512, 1462 + 40 * (1 - ease(dt / 5)));
    x.rotate(-0.035);
    x.font = '135px Display';
    x.textBaseline = 'middle';
    x.textAlign = 'center';
    const sc = Math.min(1, 890 / x.measureText(text).width) * (0.93 + 0.07 * ease(dt / 4));
    x.scale(sc, sc);
    x.lineJoin = 'round';
    x.lineWidth = 23;
    x.strokeStyle = ink;
    x.strokeText(text, 3, 7);
    x.fillStyle = col;
    x.fillText(text, 0, 0);
    x.restore();
  }
  function ripple(px, py, v) {
    if (v < 0 || v >= 1) return;
    x.save();
    x.globalAlpha = 1 - v;
    x.lineWidth = 9;
    x.strokeStyle = ink;
    x.fillStyle = lime;
    x.beginPath();
    x.arc(px, py, 17 + 4 * v, 0, Math.PI * 2);
    x.fill();
    x.stroke();
    x.lineWidth = 7;
    x.strokeStyle = blue;
    x.beginPath();
    x.arc(px, py, 24 + 55 * v, 0, Math.PI * 2);
    x.stroke();
    x.restore();
  }
  async function colour(local) {
    const i = local < 44 ? 0 : local < 95 ? 1 : 2,
      dt = local - [0, 44, 95][i];
    const im = await get(choices[i]);
    label('WHICH ONE ARE YOU?', 514, 308, 97, 919, paper);
    const w = 733,
      r = w / 411,
      h = 606 * r,
      y = 427;
    x.save();
    x.translate(519, y + h / 2 + 36 * (1 - ease(local / 7)));
    box(-w / 2 + 3, -h / 2 + 8, w + 18, h + 18, 33, ink);
    box(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 32, paper);
    x.beginPath();
    x.roundRect(-w / 2, -h / 2, w, h, 24);
    x.clip();
    // The 3x capture is a genuine 411 CSS pixel viewport. Cut only its navigation and fine print.
    x.drawImage(im, 0, 115 * 3, 411 * 3, 606 * 3, -w / 2, -h / 2, w, h);
    const positions = [
      [38, 512],
      [181, 512],
      [38, 562],
    ];
    for (const [j, k] of [0, 44, 95].entries()) {
      const [a, b] = positions[j];
      ripple((a - 205.5) * r, (b - 115 - 303) * r, (local - k + 2) / 17);
    }
    x.restore();
    chip(choices[i].toUpperCase() + '?', 1592, 66, 464, inks[i], ink, -0.038 + 0.014 * ease(dt / 6));
    realSite(paper);
  }
  async function how(local) {
    const i = Math.floor(local / 45),
      d = local % 45;
    const heading = ['SEND THE FLYER', 'CHECK THE COST', 'PREVIEW + GO LIVE'][i];
    label(heading, 517, 346, 119, 896, paper);
    const img = await get([0, 45, 78][i]);
    const [sy, height, width] = [
      [0, 1402, 740],
      [1260, 609, 894],
      [681, 975, 856],
    ][i];
    const h = (height * width) / img.width;
    x.save();
    x.translate(512, 955 + (1 - ease(d / 5)) * 45);
    x.rotate(i === 0 ? -0.05 + (0.04 * d) / 45 : 0);
    box(-width / 2 + 6, -h / 2 + 7, width + 16, h + 20, 27, ink);
    box(-width / 2 - 8, -h / 2 - 8, width + 16, h + 16, 25, paper);
    x.beginPath();
    x.roundRect(-width / 2, -h / 2, width, h, 19);
    x.clip();
    if (i === 1) {
      // Show the app’s estimate and approval action, with the personal wallet row out of shot.
      x.fillStyle = blue;
      x.fillRect(-width / 2, -h / 2, width, h);
      x.drawImage(img, 61, 1282, 958, 198, -width / 2, -h / 2 + 12, width, 185);
      x.drawImage(img, 20, 1734, 1040, 166, -width / 2, 50, width, 142);
      label('FIRST BUILD   /   EXAMPLE', 0, -2, 39, 814, lime, 'Body');
    } else x.drawImage(img, 0, sy, img.width, height, -width / 2, -h / 2, width, h);
    x.restore();
    chip(
      ['01   /   YOUR PRODUCT', '02   /   APPROVE THE PLAN', '03   /   CHECK THE TERMS'][i],
      i === 1 ? 1345 : 1510,
      43,
      736,
      lime,
      ink,
      -0.017,
    );
    label(
      ['Confirm the details.', 'Check the cap. Edits cost extra.', 'Hosting charges apply.'][i],
      514,
      1636,
      45,
      841,
      paper,
      'Body',
    );
    label('REAL CREW SCREENS    /    TIME COMPRESSED', 518, 1750, 30, 889, paper, 'Body');
  }
  const q = QRCode.create(edit.shop, { errorCorrectionLevel: 'M' }).modules;
  function end(local) {
    const cx = 517;
    label(edit.question, cx, 347, 115, 920, paper);
    chip(edit.answer, 502, 57, 802, lime, ink, -0.025);
    box(262, 637, 510, 510, 30, paper);
    const dot = Math.floor(494 / (q.size + 8)),
      z = Math.round((510 - dot * q.size) / 2);
    x.fillStyle = ink;
    for (let j = 0; j < q.size; j++)
      for (let i = 0; i < q.size; i++)
        if (q.get(j, i)) x.fillRect(262 + z + dot * i, 637 + z + dot * j, dot, dot);
    label('SCAN TO TRY NJERI’S SHOP', cx, 1217, 41, 854, mint, 'Body');
    label(new URL(edit.shop).hostname, cx, 1293, 50, 900, paper, 'Body');
    label(edit.prompt, cx, 1446, 44, 916, paper, 'Body');
    chip(edit.brandUrl, 1574, 80, 683, lime, ink, -0.02 + 0.008 * ease(local / 10));
    label('FICTIONAL SHOP   /   REAL SCREENS   /   AI CAST + MUSIC', cx, 1741, 27, 902, paper, 'Body');
    label('Demo only. No orders.', cx, 1796, 29, 805, paper, 'Body');
  }
  return async (f) => {
    const { kind, local, source } = shotAt(f);
    last = await get('white');
    if (kind === 'cast') {
      await cast(source);
      top(f < 135 ? 'NAIROBI   /   KENYA' : 'NJERI INK   /   04');
      const c = edit.captions.find(([a, b]) => a <= f && f < b);
      if (!c || c[2][0] === '[') return;
      const [a, , txt] = c;
      if ([0, 80, 609, 647].includes(a)) punch(txt.toUpperCase(), a === 609 ? pink : lime, f - a);
      else chip(txt, 1453, 57, Math.min(892, txt.length * 34 + 106), paper, ink, -0.012);
      return;
    }
    x.fillStyle = blue;
    x.fillRect(0, 0, 1080, 1920);
    ray(f / 30, 941, '#1c1ed5');
    top(
      kind === 'end'
        ? 'NJERI INK   /   FINALE'
        : kind === 'colour'
          ? 'NJERI INK    /    LIVE'
          : 'THE BUILD   /   RECAP',
    );
    if (kind === 'colour') await colour(local);
    if (kind === 'how') await how(local);
    if (kind === 'end') end(local);
  };
}
module.exports = finale;
