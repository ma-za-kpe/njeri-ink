# From a Nairobi flyer to four short films

[Play the finished example](https://ma-za-kpe.github.io/njeri-ink/) · [Script](SCRIPT.md) · [Prompts](PROMPTS.md)

There are two ways through this workshop. Sections 1–5 follow the shop owner. Sections 6–12 reproduce the film. If you only want to make a remix, start at section 6. You already have the captures and dialogue.

![Five frames from the finished film](docs/images/frames.jpg)

## 1. Give the story one thing to prove

Wanjiku wants to see Njeri’s office. Njeri has a phone. Let the viewer see a product change on that phone before the friends discuss the software.

Write a single buyer task before shooting. Ours was “Choose Mint, keep the CEO print and find the order button without hunting.” That gives you a way to tell whether the film and the product work.

Pick a fictional business or obtain permission. Use controlled test contact details. Remove private contacts, chats, payment details, addresses and notifications before capturing anything. Keep the master recordings outside your public repository.

## 2. Start with one good flyer

[Look at Njeri’s flyer](assets/lessons/0.png). It contains one hero product, a distinctive blue CEO print and a lime underline. The price is KSh 1,200, sizes are S–XXL and pickup is in Ngara, Nairobi. The test email uses the reserved .example domain.

For your own flyer, put the product and amount together. Make the currency, sizes, pickup and permitted contact method easy to read. Photograph an actual product if customers will rely on the image. Ask for permission to reproduce any artwork.

## 3. Build the first preview on Android

These are the steps from the filmed Crew session. Button names, credit terms and availability may change. Making a new shop can cost credits. Replaying the included video project makes no calls to Crew.

1. Open a new project in [Crew](https://tellcrew.app/). Tap **+**, choose the flyer from the gallery and tap **Send photo**.
2. Read the photo-analysis limit before tapping **Read my photos**. Choose **My products** for something you sell. An inspiration image serves a different purpose.
3. Check every extracted value. Njeri had to enter **1200** and **KES** even though the flyer showed the price. Select the flyer colours if you want to retain them. Tap **Confirm**.
4. Choose **Yes, plan my website**. Answer the design and scope questions. We kept the blue, cream and green direction and one tee.
5. Check sizes, pickup, price and the order address in the plan. Correct missing or wrong facts before approving your own project. The first plan in this run missed two lines even though the final page recovered them.
6. Read the estimate **and** the maximum reservation before pressing **Build my first preview**. Wait for a ready version, then open **Try it**. If the picture is still loading, avoid buying another build just to refresh it.

**Make it teachable.** Show one mistake and one correction. Film 1 gives the empty price field its own beat. Someone watching silently can see exactly what to type.

## 4. Shop your own site, then change it

At a phone width of 411 CSS pixels, the original price began 1,205 pixels down the page. The email action was farther down again. A real person trying to order had a reason to stop scrolling.

In the same project, describe what must change and what must stay. [Read the complete change request](PROMPTS.md). In this run the button move and picker were **one combined change**. We split the lesson into two films. We chose Pink and Mint as demo variants.

Crew asked for the email again. We reconfirmed the example address. Check the revised plan and its credit cap, then approve only if it is right for you. This was an interactive edit. A small estimate can differ substantially from the final debit.

Open the new preview. Start with Cream. Tap Pink, Mint, then Cream again. Check the print, amount, size range and original flyer. Inspect all order actions. In this example the top email subject follows the colour. The lower links omit it. A real seller should correct those paths and test a working inbox before accepting orders.

## 5. Publish the intended version

Open **Go live** on the right version. Review the public address and recurring hosting terms. Proceed only if you accept them. The interactive version in this example entered a separate review and later went live. “Ready to try” is a preview state.

Copy the **public** address. Open it in a clean signed-out browser, preferably on a second device. Test that the actual shirt changes. [Try this demo](https://njeri-ink-nairobi.crewapps.site/). The illustrated tee shows the interaction. It cannot guarantee a real fabric match.

We captured the three actual states in [assets/site](assets/site). If you have desktop Chrome and want to repeat the check, the optional command below visits the live demo and can appear in its traffic. It saves fresh PNGs under `out/new-captures/` and leaves your reviewed assets untouched.

```sh
npm run capture
```

Run this after section 6 installs the dependencies. Set `CHROME_BIN` to a Chromium executable if you do not have standard Chrome. [The capture script](tools/capture.cjs) checks the radio, accessible image name and main email subject without sending email. Adapt its allowlist, assertions, selectors and tap positions before using another site.

## 6. Set up the film project

Use Node.js 20 or newer, npm, FFmpeg and ffprobe. The encoder uses libx264, AAC and the loudnorm filter. Confirm each command exists on your machine.

```sh
node --version
npm --version
ffmpeg -version
ffprobe -version
git clone https://github.com/ma-za-kpe/njeri-ink.git
cd njeri-ink
npm ci
npm test
npm run watch
```

Open the local address printed by the server. Try the chapter buttons. Press Ctrl+C to stop the server or open a second terminal in the same folder.

## 7. Record the phone and isolate the useful pixels

We used the project chat on an Android emulator, a controlled account and a real production build. We captured the actions as they happened, including the quote before approval. The phones in the lessons show screen captures and recordings. The first version’s order detail is a replay of the saved site.

If you have Android platform tools and a dedicated test device, record a short example with these commands. Keep the output in the ignored folder. Record only the test app. Stop early with Ctrl+C.

```sh
mkdir -p out
adb devices
adb exec-out screencap -p > out/raw-screen.png
adb shell screenrecord --time-limit 15 /sdcard/lesson-take.mp4
adb pull /sdcard/lesson-take.mp4 out/raw-take.mp4
```

When multiple devices are present, specify the intended one with `adb -s SERIAL`. Inspect the entire clip including the first and last frames. Crop notifications, account balances, keys and links out of the actual source before publishing. A graphic covering a password on the final video leaves the original raw file exposed if you commit it.

The public examples retain safe portions of the captures. White bands are deliberate. The lesson renderer uses a vertical focal point and viewport height to select the useful area. For a new recording, convert to constant 15 fps like the sample. Example coordinates here suit a tall portrait recording. Adjust them to your screen.

```sh
ffmpeg -i out/raw-take.mp4 -map_metadata -1 -an -vf "crop=1080:900:0:800,fps=15" -c:v libx264 -crf 17 out/review-this.mp4
```

Review the resulting pixels before promoting a file into `assets/`. Check the filenames too. Thumbnail strips alone can miss a one-frame disclosure.

## 8. Make the three phone lessons

Each row of [src/lessons.cjs](src/lessons.cjs) provides the start time, source, focal height, headline, teaching line, action label, visible fraction and optional clip times. A number points to a still. A string such as `m17` points to a recording. A vertical bar breaks a title over two lines.

For a controlled first change, edit the first headline. Keep the timing unchanged. Look at the proof sheet and make sure the new title leaves the product readable.

```sh
node src/film.cjs 1 proof
npm run render -- 1
npm run check -- 1
```

Repeat with 2 and 3. The final six seconds of each lesson hold a short prompt. Check both the 1080-pixel master and a phone-size playback. The original Desktop exports used system fonts and hardware encoding. The public edition uses packaged fonts, masked sources and libx264 so people can rebuild on other systems.

## 9. Direct the Nairobi scene

Record two performers with permission or use a service that permits your intended use. We generated a single rooftop scene with dialogue through HyperFrames and HeyGen. [The direction](PROMPTS.md) fixes who wears blue, who asks the question and where the friends look. The video generation was separate from the website work.

Listen before cutting. A good performance rarely hits every scripted second. We kept the short pause before “Bestie deposit!” and the laughter. The original OpenAI Sound instrumental from the three lessons ties the finale to the series.

For the included performance, [src/phone.cjs](src/phone.cjs) tracks three phone corners through the lift. The keyframes use a smaller inspection crop. The renderer interpolates those points, maps a rectangle onto the handset and clips a genuine shop capture inside it. The shop image is composited into the performance. There was no live camera recording of someone operating the app.

To use a different take, replace the cast file, measure the new frame rate and first picture timestamp, and update the frame selection and corner tracks. The current shot uses a 24 fps source and roughly two frames of picture offset. Do not reuse the corner coordinates for a different phone movement.

## 10. Give the viewer time to choose

[The edit file](src/edit.json) uses integer frames. At 30 fps, frame 135 is 4.5 seconds. The first 135 frames ask the question. Then the conversation pauses for five seconds while we show three real shop states. A second insert shows the flyer, quote and publish controls. The friends get the last word.

Each cut stores an inclusive start frame and exclusive end frame. A cast cut also has a source offset. [The mixer](src/mix.cjs) places the same audio segment at the same output frame. The music rises on the product inserts and dips under the joke. When changing timings, update the volume envelopes, subtitle cues, screen highlights and chapter list together.

Change the `answer` field to “Ask the group chat.” Keep the shop URL pointed to the public demo. Use these commands to make your copy.

```sh
npm run proof
npm run render -- 4
npm run check -- 4
```

Review `out/4-proof.jpg`, then watch `out/4.mp4`. The software also writes `out/4.srt` and `out/4.vtt`. The 900 frames stream directly into FFmpeg. Source JPEGs and WAVs live in `out/`.

## 11. Check the release

Run [the checklist](REVIEW.md). The automated verifier decodes the MP4, checks duration, dimensions and both sidecars, and reads the final QR from three moments at full size and again at 360 pixels wide. Check it after uploading too. Platforms can crop, compress or cover it.

Watch on mute with people unfamiliar with the product. Ask what happened and what they would tap next. Then listen without looking at the screen. Make sure names, dialogue and pauses still sound natural. Have a local speaker check the delivery before a campaign.

## 12. Share your own version

Keep your exported master. For the example player, copy your approved MP4 and VTT into the matching numbered files in `docs/`, regenerate its poster and update the chapter copy in `docs/watch.js`. Select the public page link for single-phone viewers. They cannot easily scan the QR on the device they are watching.

Only publish content you have the right to share. Replace our sample characters, music, branding and business assets for your own campaign. Keep raw recordings, internal reports and credentials outside version control. Verify the exact files in the public branch. This example serves the static `docs/` directory on GitHub Pages.

[Back to the four films](https://ma-za-kpe.github.io/njeri-ink/) · [Code and usage](README.md)
