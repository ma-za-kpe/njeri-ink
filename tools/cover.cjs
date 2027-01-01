const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas');
const fs = require('node:fs');
async function cover() {
  GlobalFonts.registerFromPath('docs/fonts/title.woff2', 'Barlow');
  const canvas = createCanvas(1200, 630),
    ctx = canvas.getContext('2d');
  ctx.fillStyle = '#1719d5';
  ctx.fillRect(0, 0, 1200, 630);
  ctx.drawImage(await loadImage('assets/white.png'), 50, 48, 201, 63);
  ctx.font = '182px Barlow';
  ctx.fillStyle = '#fff9e9';
  ctx.fillText('BESTIE', 49, 289);
  ctx.fillStyle = '#d8ff39';
  ctx.fillText('DEPOSIT.', 49, 448, 620);
  ctx.fillStyle = '#fff9e9';
  ctx.font = '46px Barlow';
  ctx.fillText('ONE FLYER. FOUR FILMS. REAL SHOP.', 54, 559, 605);
  const poster = await loadImage('docs/images/4.jpg');
  ctx.drawImage(poster, 0, 62, 540, 630, 660, 0, 540, 630);
  fs.writeFileSync('docs/images/social.jpg', canvas.toBuffer('image/jpeg', 91));
}
cover().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
