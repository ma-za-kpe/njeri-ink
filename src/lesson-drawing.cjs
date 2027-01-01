// Shared type, card and crop helpers plus the original three lesson layouts.
const { loadImage } = require('@napi-rs/canvas');
module.exports = function drawing(ep, beats, x) {
  const W = 1080,
    H = 1920;
  const blue = '#1111c9',
    lime = '#d5fc31',
    ink = '#101037',
    cream = '#fff9e9',
    pink = '#ffaccd',
    mint = '#9bf7d9';
  function box(a, b, w, h, r, col) {
    x.fillStyle = col;
    x.beginPath();
    x.roundRect(a, b, w, h, r);
    x.fill();
  }
  function label(t, X, Y, z, width, col, face = 'Display', align = 'center') {
    x.textAlign = align;
    x.textBaseline = 'middle';
    x.font = z + 'px "' + face + '"';
    x.fillStyle = col;
    const ratio = Math.min(1, width / x.measureText(t).width);
    x.save();
    x.translate(X, Y);
    x.scale(ratio, 1);
    x.fillText(t, 0, 0);
    x.restore();
  }
  const ease = (k) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 4);
  const file = (id) =>
    typeof id === 'number'
      ? 'assets/lessons/' + id + '.png'
      : ['white', 'mark'].includes(id)
        ? 'assets/' + id + '.png'
        : 'assets/site/live-' + id + '.png';
  const pool = {};
  async function get(id) {
    if (pool[id]) return pool[id];
    return (pool[id] = await loadImage(file(id)));
  }
  function lines(text, y, max, font, col = 'cream') {
    let a = text.split('|');
    a.forEach((w, i) => label(w, 520, y + (i - (a.length - 1) / 2) * font * 0.98, font, max, col));
  }
  function ray(t, y, color) {
    x.save();
    x.translate(534, y);
    x.rotate(0.04 * t);
    x.fillStyle = color;
    for (let i = 0; i < 24; i++) {
      x.rotate(Math.PI / 12);
      x.beginPath();
      x.moveTo(20, 0);
      x.lineTo(1550, 38);
      x.lineTo(1550, 95);
      x.closePath();
      x.fill();
    }
    x.restore();
  }
  function sticker(text, yy, z, width, bg, fg, a = 0) {
    x.save();
    x.translate(517, yy);
    x.rotate(a);
    box(-width / 2 + 5, -z * 0.8 + 9, width, z * 1.6, 5, ink);
    box(-width / 2, -z * 0.8, width, z * 1.6, 5, bg);
    label(text, 0, 0, z, width - 41, fg, 'Body');
    x.restore();
  }
  function frame(img, mid, span, top, bottom, u, dt, pop, opening) {
    const ratio = img.width / img.height,
      ht = bottom - top,
      ww = ep === 3 && img.width === 1000 ? (opening ? 703 : 785) : opening ? 865 : 918;
    const cropH = Math.min(img.height * span, (ht * img.width) / ww);
    const cy = Math.max(cropH / 2, Math.min(img.height - cropH / 2, img.height * mid));
    const hh = (cropH / img.width) * ww,
      sc = 1 - 0.045 * (1 - pop) + 0.012 * u;
    x.save();
    x.translate(519, (top + bottom) / 2 + 38 * (1 - pop));
    x.scale(sc, sc);
    x.rotate(opening ? -0.037 + 0.035 * u : 0);
    box(-ww / 2 + 8, -hh / 2 + 15, ww + 10, hh + 10, 26, ink);
    box(-ww / 2 - 7, -hh / 2 - 7, ww + 14, hh + 14, 27, cream);
    x.beginPath();
    x.roundRect(-ww / 2, -hh / 2, ww, hh, 20);
    x.clip();
    x.drawImage(img, 0, cy - cropH / 2, img.width, cropH, -ww / 2, -hh / 2, ww, hh);
    x.restore();
  }
  function caption(caption, base, fg) {
    x.font = '53px "Body"';
    let best = caption,
      bm = 1e6;
    const a = caption.split(' ');
    if (x.measureText(caption).width > 914) {
      for (let i = 1; i < a.length; i++) {
        let lines = [a.slice(0, i).join(' '), a.slice(i).join(' ')];
        let score = Math.max(...lines.map((l) => x.measureText(l).width));
        if (score < bm) {
          best = lines.join('|');
          bm = score;
        }
      }
    }
    let rows = best.split('|');
    rows.forEach((row, j) =>
      label(row, 512, base + (j - (rows.length - 1) / 2) * 67, 54, 892, fg, 'Body'),
    );
  }
  let prevFile = '',
    prev;
  async function paint(i, t) {
    const [start, id, mid, title, cap, kicker, span, from = 0, to = 0] = beats[i],
      dt = t - start,
      u = dt / ((beats[i + 1]?.[0] ?? 30) - start),
      pop = ease(dt / 0.22);
    const end = id === 'card',
      first = i === 0,
      light = !first && !end && i % 3 === 2,
      bg = light ? cream : blue,
      fg = light ? ink : cream,
      accent = light ? blue : lime;
    x.fillStyle = bg;
    x.fillRect(0, 0, W, H);
    ray(t, 920, light ? '#f9efda' : '#191bd1');
    x.save();
    x.translate(0, 7 * Math.sin(t * 4));
    x.drawImage(await get(light ? 'mark' : 'white'), 48, 103, 248, 77.5);
    label('NJERI INK    /    0' + ep + '  OF  03', 956, 145, 34, 596, fg, 'Body', 'right');
    x.restore();
    if (end) {
      sticker(kicker, 335, 49, 713, lime, ink, -0.045);
      const a = title.split('|');
      x.save();
      x.translate(0, 38 * (1 - pop));
      const h = 765;
      box(71, 462, 901, h, 32, ink);
      box(60, 449, 901, h, 32, cream);
      label('“', 137, 561, 160, 130, blue, 'Body');
      a.forEach((l, j) =>
        label(l, 120, 670 + j * 130, 103, 792, j === a.length - 1 ? blue : ink, 'Body', 'left'),
      );
      x.restore();
      label(cap, 503, 1320, 48, 882, cream, 'Body');
      sticker('tellcrew.app', 1490, 72, 708, lime, ink, -0.026);
      label('PAUSE   /   COPY   /   TRY IT', 522, 1648, 34, 825, cream, 'Body');
    } else {
      const two = title.includes('|');
      x.save();
      x.translate(-43 * (1 - pop), 0);
      x.transform(1, 0, -0.055, 1, 22, 0);
      lines(title, two ? 365 : 343, 918, two ? 135 : 145, fg);
      x.restore();
      let img;
      if (typeof id === 'string') {
        const loc =
          'out/' +
          id +
          '/' +
          String(1 + Math.round((from + (to - from) * u) * 15)).padStart(3, '0') +
          '.jpg';
        if (prevFile !== loc) {
          prev = await loadImage(loc);
          prevFile = loc;
        }
        img = prev;
      } else img = await get(id);
      const top = two ? 558 : 478,
        bottom = 1387,
        ratio = img.height / img.width;
      const h = Math.min(bottom - top, ratio * span * (two ? 865 : 918));
      if (ep === 1 && i === 1) {
        x.save();
        x.translate(298, 957);
        x.rotate(-0.07 + 0.03 * u);
        box(-258, -330, 522, 660, 14, ink);
        box(-266, -340, 522, 660, 14, cream);
        x.drawImage(img, -255, -325, 500, 625);
        x.restore();
        x.save();
        x.translate(730 + 32 * (1 - pop), 930);
        x.rotate(0.035);
        const page = await get(53);
        box(-225, -425, 450, 866, 40, ink);
        box(-217, -417, 434, 850, 35, cream);
        x.beginPath();
        x.roundRect(-207, -407, 414, 830, 27);
        x.clip();
        x.drawImage(page, -207, -407, 414, 830);
        x.restore();
      } else {
        frame(img, mid, span, top, bottom, u, dt, pop, two);
      }
      if (ep === 1 && id === 13) {
        x.save();
        x.strokeStyle = blue;
        x.lineWidth = 6;
        x.beginPath();
        x.roundRect(716, 960, 240, 112, 26);
        x.stroke();
        x.restore();
      }

      sticker(
        kicker,
        (top + bottom + h) / 2 + (ep === 3 ? 39 : 27),
        34,
        Math.min(922, kicker.length * 24 + 96),
        light ? blue : lime,
        light ? cream : ink,
        -0.019,
      );
      caption(cap, 1577, fg);
    }
    for (let j = 0; j < beats.length; j++) {
      let inc = 875 / beats.length;
      box(78 + j * inc, 1710, inc - 7, 7, 2, light ? '#d1d0dc' : '#5659dd');
      if (j <= i) box(78 + j * inc, 1710, (inc - 7) * (j === i ? u : 1), 7, 2, accent);
    }
    label('DEMO SHOP   /   REAL CREW SCREENS   /   AI ART + MUSIC', 512, 1760, 26, 882, fg, 'Body');
  }

  return { x, box, label, ray, get, paint };
};
