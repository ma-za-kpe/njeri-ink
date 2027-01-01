// [native frame at 24 Hz, top-left x/y, top-right x/y, bottom-left x/y].
// Landmarks are in a 155 × 310 inspection crop at (0,130), displayed at half scale.
const keys = [
  [68, 56, 124, 119, 148, 4, 249],
  [69, 46, 134, 115, 151, 5, 268],
  [70, 38, 139, 108, 149, 0, 284],
  [71, 37, 139, 106, 151, 0, 287],
  [72, 35, 137, 104, 148, 0, 281],
  [73, 36, 136, 105, 150, 4, 278],
  [74, 40, 133, 113, 149, 8, 277],
  [75, 45, 134, 118, 149, 12, 277],
  [77, 45, 134, 119, 149, 14, 277],
  [79, 47, 134, 121, 149, 15, 278],
  [81, 48, 133, 121, 150, 15, 277],
  [83, 50, 132, 124, 149, 19, 276],
  [85, 55, 130, 128, 147, 23, 272],
  [87, 56, 130, 128, 146, 23, 272],
  [89, 56, 129, 128, 146, 22, 272],
  [91, 56, 128, 128, 145, 22, 271],
  [93, 55, 127, 127, 144, 21, 270],
  [95, 54, 126, 126, 143, 20, 269],
  [97, 53, 125, 125, 142, 19, 268],
  [99, 51, 125, 123, 142, 17, 268],
  [101, 49, 126, 121, 143, 15, 269],
  [103, 47, 127, 119, 144, 13, 270],
  [105, 46, 128, 118, 145, 12, 271],
  [106, 44, 130, 116, 147, 10, 273],
];
module.exports = function phone(ctx, image, frame) {
  if (frame < 68 || frame > 106) return;
  const i = keys.findIndex((row) => row[0] >= frame);
  const a = keys[Math.max(0, i - 1)],
    b = keys[i];
  const u = (frame - a[0]) / (b[0] - a[0] || 1);
  const [, x, y, r, t, l, d] = a.map((n, k) => n + (b[k] - n) * u);
  // Fit the unmodified screen inside the moving bezel, leaving the fingers visible.
  ctx.save();
  ctx.translate(0, 130);
  ctx.scale(312 / 155, 624 / 310);
  ctx.transform((r - x) / 100, (t - y) / 100, (l - x) / 200, (d - y) / 200, x, y);
  ctx.beginPath();
  ctx.roundRect(7, 7, 86, 186, 10);
  ctx.clip();
  ctx.globalAlpha = Math.min(0.93, (frame - 68) / 4);
  ctx.fillStyle = '#fff9ea';
  ctx.fillRect(7, 7, 86, 186);
  ctx.drawImage(image, 7, 17, 86, 164);
  ctx.restore();
};
