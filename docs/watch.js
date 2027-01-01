const films = [
  [
    'My CEO is',
    'a T-shirt.',
    'Njeri has a flyer. She sends it to Crew and catches a missing price before the first build.',
    [
      [0, 'The flyer'],
      [5, 'Add a photo'],
      [12.5, 'Photo use'],
      [15, 'Check the price'],
      [24, 'Try a prompt'],
    ],
  ],
  [
    'Would you',
    'order this?',
    'There’s a price on the page. Where would you tap to order? Open the first preview like a customer.',
    [
      [0, 'The buyer test'],
      [5, 'Check the quote'],
      [13.5, 'Try it'],
      [19, 'Find the price'],
      [24, 'Try a prompt'],
    ],
  ],
  [
    'Pick',
    'your CEO.',
    'Three colours. One print. Njeri asks Crew to change the fabric when a customer taps a colour.',
    [
      [0, 'Choose a tee'],
      [3.5, 'Ask in chat'],
      [9.5, 'Review the cap'],
      [15.5, 'Tap the colours'],
      [24, 'Try a prompt'],
    ],
  ],
  [
    'Bestie',
    'Deposit.',
    '“Madam CEO! Where’s your office?” Njeri holds up her phone. By the end of tea, her best friend wants a website too.',
    [
      [0, 'The office'],
      [4.5, 'Pick a colour'],
      [9.5, 'On your phone?'],
      [13.5, 'How she did it'],
      [18, 'The pitch'],
      [24.5, 'Try the shop'],
    ],
  ],
];
const $ = (id) => document.getElementById(id);
const video = $('film');
let current = 4;
async function play(t) {
  if (typeof t === 'number') video.currentTime = t;
  try {
    await video.play();
  } catch {
    $('cover').hidden = false;
  }
}
function renderTime() {
  const jumps = $('scenes').children;
  const which = films[current - 1][3].findLastIndex(([s]) => s <= video.currentTime);
  [...jumps].forEach((b, i) =>
    i === which ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'),
  );
}
function choose(n, scroll = true) {
  video.pause();
  current = n;
  const [first, last, summary, scenes] = films[n - 1];
  const headline = document.createElement('em');
  headline.textContent = last;
  $('title').replaceChildren(first, document.createElement('br'), headline);
  $('number').textContent = '0' + n;
  $('summary').textContent = summary;
  $('download').href = n + '.mp4';
  video.poster = 'images/' + n + '.jpg';
  video.setAttribute('aria-label', first + ' ' + last);
  video.querySelector('track').src = n + '.vtt';
  video.src = n + '.mp4';
  video.load();
  $('cover').hidden = false;
  $('play').textContent = '▶  Play film';
  $('scenes').replaceChildren(
    ...scenes.map(([start, title]) => {
      const btn = document.createElement('button'),
        time = document.createElement('span');
      time.textContent = '0:' + String(start).padStart(start % 1 ? 4 : 2, '0');
      btn.append(time, title);
      btn.onclick = () => {
        play(start);
        if (innerWidth < 941) $('film').scrollIntoView({ block: 'center' });
      };
      return btn;
    }),
  );
  [...$('films').children].forEach((b, i) => b.setAttribute('aria-pressed', String(n === i + 1)));
  renderTime();
  if (scroll) {
    location.hash = 'film-' + n;
    $('watch').scrollIntoView();
  }
}
films.forEach(([a, b], i) => {
  const btn = document.createElement('button'),
    image = document.createElement('img'),
    label = document.createElement('span');
  image.src = 'images/' + (i + 1) + '.jpg';
  image.alt = '';
  label.textContent = '0' + (i + 1) + '   /   30 SEC';
  btn.append(image, label, a + ' ' + b);
  btn.onclick = () => choose(i + 1);
  $('films').append(btn);
});
video.ontimeupdate = renderTime;
video.onplay = () => {
  $('cover').hidden = true;
  $('play').textContent = 'Ⅱ  Pause';
};
video.onpause = () => {
  $('play').textContent = '▶  Play film';
};
video.onended = () => {
  $('cover').hidden = false;
  $('play').textContent = '▶  Replay';
};
$('play').onclick = () => {
  if (video.paused) {
    play();
    video.scrollIntoView({ block: 'center' });
  } else video.pause();
};
$('cover').onclick = () => play();
for (const b of $('swatches').children)
  b.onclick = () => {
    for (const other of $('swatches').children) other.setAttribute('aria-pressed', String(b === other));
    $('tee').src = 'images/' + b.textContent + '.jpg';
    $('tee').alt = b.textContent + ' CEO tee from the live shop';
  };
$('copy').onclick = async () => {
  const q = document.querySelector('blockquote');
  try {
    await navigator.clipboard.writeText(q.textContent);
    $('copy').textContent = 'Copied!';
  } catch {
    const r = document.createRange();
    r.selectNodeContents(q);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    $('copy').textContent = 'Use Copy';
  }
  setTimeout(() => ($('copy').textContent = 'Copy prompt'), 2100);
};
function fromHash() {
  const m = location.hash.match(/^#film-([1-4])$/);
  return m ? Number(m[1]) : 4;
}
choose(fromHash(), false);
addEventListener('hashchange', () => {
  if (location.hash.startsWith('#film-') && fromHash() !== current) choose(fromHash(), false);
});
