# Outlier

Say what nobody else would. A daily word game: seven prompts a day, and the rarer your answer, the farther your probe flies.

**Play:** https://jiddyclips7-beep.github.io/outlier/

## Modes
- **Daily flight**: seven prompts, the same set for every player, changing at local midnight. Quitting partway keeps your progress; a prompt you saw but left counts as out of time.
- **Unlimited**: random prompts, never runs out.
- **Archive**: replay past days.
- **Themed packs**: Food & drink, Creatures, Space & science, Word play, Around the world, Arts & games, Everyday things, Pop culture, Planet Earth, Out and about, Kitchen & table, Music & screen, Wild science, Game day, Sweet tooth & sips, Storyland, Home & hobbies, Tech & numbers, Jet set, Body works, Down on the farm, Style file, Stage & song, Party time.
- **Supernova**: pass-and-play party game for one device.
- **Gem vault**: collect the One in an Outlier gem hidden in every prompt.
- **Hangar**: spend stardust earned by playing on probes, trails, lines, skies and planet sets.

## Scoring
Common 10 AU · Uncommon 30 · Rare 60 · **One in an Outlier** 100 (one hand-picked gem per prompt) · Not so secret 20 (the deep cut everyone reaches for).

Each prompt gives 15 seconds (turn on relaxed mode to remove the clock). Typos, swapped letters and sound-alike spellings are autocorrected and the game shows what your answer counted as.

## Links
Add `#daily`, `#unlimited`, `#packs`, `#supernova`, `#gems`, `#hangar`, `#account`, `#archive` or `#pack-food` (etc.) to the link to open a mode directly.

## Notes
Everything is in `index.html`; no build step. Rarity comes from built-in answer lists ordered from most to least common, so it is an estimate, not live player data. Scores are kept in each player's browser.

176 prompts and about 15,000 answers.

## Email login (optional)

Login is built in but switched off until it has a Firebase project.

1. At https://console.firebase.google.com create a project (the free Spark plan is enough).
2. **Authentication > Get started > Email/Password**: enable it.
3. **Firestore Database > Create database** in production mode. In its **Rules** tab, paste `firestore.rules` from this repo and publish.
4. **Project settings > Your apps > Web**: register an app, then copy `apiKey` and `projectId` into `CLOUD` in `index.html`.

Both values are public identifiers, not secrets. `firestore.rules` is what keeps each player's save private.
