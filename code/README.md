# TheKardecCode

The questions of The Spirits' Book (Allan Kardec, 1860) on a dial. Turn it, and read the question and the answer where it stops. English, Portuguese, Filipino and the original French. No account, no server, no tracking: everything stays on the phone and works without internet.

## Try it

Live at https://kardec.dev/code/. On your computer: `npm run book`, `npm run build` and `npm start`, then open http://localhost:8080. The whole app is the folder `www`; any web server can serve it. `www/data` and `www/sw.js` are made by the first two commands and are not in git. A push to main that changes this folder puts the new version online, through `website/build.sh`.

## Where things are

- `www/app.js`: the dial, the screens and what is kept on the device. `book.js`: the book and the search. `card.js`: the picture of a question. `phone.js`: sharing and the small vibration. `words.js`: the words of the app in each language.
- `www/data`: the book, made by `npm run book` from the kardec.dev API.
- `npm run build` writes `www/sw.js`, which makes the app work offline. Run it after every change in `www`.
- `npm test` plays the app in a phone-size Chromium (set CHROME to its path). `test/webkit.py` does the main steps in Safari's engine.
- `ios` and `android`: the store apps, made with Capacitor. `npm run native` copies `www` into them (needs Node.js 24). Compiled for Android on 2027-01-02; not yet opened in Xcode. Open `ios/App/App.xcodeproj` in Xcode (`npx cap open ios`) or `android` in Android Studio.
- `scripts/sky.py` paints the sky, from nebulas at question 1 to sunrise at 1019. `www/sky.js` brings it to life on the graphics chip: twinkling and shooting stars, a turning galaxy, northern lights, moving water. Without a graphics chip, with less motion asked for on the phone, or with "Moving sky" off in the menu, the still picture `sky.webp` shows.

## Facts about the book

The 1860 edition has no question 1011. Twenty numbered items are text, not questions (59, 100 to 113, 205, 455, 604, 872, 930); Random skips them. Questions 943 to 957 are about suicide and show a help link.

## Licences

French text: Wikisource transcription, CC BY-SA 4.0. Translations: made by AI from it, CC BY-SA 4.0, not yet checked by a person. Fonts: Montserrat and Gelasio, SIL Open Font License.
