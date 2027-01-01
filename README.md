# Njeri Ink · Bestie Deposit

**“Madam CEO! Where’s your office?”** Njeri holds up her phone.

[![Wanjiku asks about the office, Njeri raises a phone, the tee turns pink, the source flyer appears and the friends laugh.](docs/images/frames.jpg)](https://ma-za-kpe.github.io/njeri-ink/)

**[Watch the four films](https://ma-za-kpe.github.io/njeri-ink/)** · [Follow the tutorial](TUTORIAL.md) · [Try the shop](https://njeri-ink-nairobi.crewapps.site/) · [Download the finale](https://ma-za-kpe.github.io/njeri-ink/4.mp4)

This Nairobi comedy started with a single flyer and a very small shopping question. If I choose Mint, does the tee actually change? The answer became three phone lessons and a fourth film about a friend who spots a business opportunity.

Njeri, Wanjiku and the rooftop scene are fictional. The Crew project, the public demo and the captured colour changes are real. The sample inbox cannot receive orders.

## Pick a film

| 30-second film | What you learn | Render |
|---|---|---|
| [01 · My CEO is a T-shirt](https://ma-za-kpe.github.io/njeri-ink/#film-1) | Turn a flyer into a plan and catch a missing price | `npm run render -- 1` |
| [02 · Would you order this?](https://ma-za-kpe.github.io/njeri-ink/#film-2) | Test the order path on a phone | `npm run render -- 2` |
| [03 · Pick your CEO](https://ma-za-kpe.github.io/njeri-ink/#film-3) | Ask for an interactive edit and verify it | `npm run render -- 3` |
| [04 · Bestie Deposit](https://ma-za-kpe.github.io/njeri-ink/#film-4) | Match a real screen to a moving phone, cut the dialogue and check the QR | `npm run render -- 4` |

## Make your first cut

Install Node.js 20+ and FFmpeg with ffprobe, libx264 and AAC support. Node 22 or 24 is a good starting point. You can render all four examples from the included assets without a paid account, credentials or a new generation. The original production used paid services.

```sh
git clone https://github.com/ma-za-kpe/njeri-ink.git
cd njeri-ink
npm ci
npm test
npm run proof
npm run render -- 4
npm run check -- 4
```

Open `out/4-proof.jpg` for the shot sheet and `out/4.mp4` for your film. SRT and WebVTT captions sit beside it. Run `npm run watch` to open a local server for the four **published** cuts. It prints a loopback address. Your new renders stay in `out/`.

**One small experiment.** Change `answer` in [src/edit.json](src/edit.json) to “Ask the group chat.” Run the proof, render and check again. Look at the last frame and the final caption. Both should change. Keep the QR pointed at a public demo you have permission to show.

## Under the hood

| Job | Working example |
|---|---|
| Story and direction | [Dialogue and timed cut](SCRIPT.md) · [Production prompts](PROMPTS.md) |
| Android footage and original flyer | [Frame selections](src/lessons.cjs) · [Crops and titles](src/lesson-drawing.cjs) |
| Real shop, opened signed out | [Optional Playwright capture](tools/capture.cjs) |
| HeyGen performance generated through HyperFrames | [Shot notes](PROMPTS.md) · [Motion tracking](src/phone.cjs) |
| OpenAI Sound score, dialogue and ducking | [FFmpeg mix](src/mix.cjs) |
| Frame-by-frame Canvas and Node.js | [Scene drawing](src/finale.cjs) · [Encoder](src/film.cjs) |
| Playback, captions and final checks | [HTML player](docs/index.html) · [Test plan](REVIEW.md) |

Built by **Maku Pauline mAzakpe**, founder of [Crew](https://tellcrew.app/), with OpenAI Codex. See also [The First Link](https://github.com/ma-za-kpe/the-first-link), our Kampala café film.

The original software and written tutorial are [MIT licensed](LICENSE). The sample films, script, recordings, artwork, screenshots and brand marks have [separate terms](MEDIA.md). The Crew product and its backend stay outside this repository.
