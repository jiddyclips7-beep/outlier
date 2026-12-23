# Outlier

Say what nobody else would. A daily word game: seven prompts a day, and the rarer your answer, the higher your rocket flies.

**Play:** https://playoutlier.github.io/outlier/

## Modes
- **Daily flight**: seven prompts, the same set for every player, changing at local midnight. Quitting partway keeps your progress; a prompt you saw but left counts as out of time.
- **Unlimited**: random prompts, never runs out.
- **Archive**: replay past days.
- **Themed packs**: Food & drink, Creatures, Space & science, Word play, Around the world, Arts & games, Everyday things, Pop culture, Planet Earth, Out and about, Kitchen & table, Music & screen, Wild science, Game day, Sweet tooth & sips, Storyland, Home & hobbies, Tech & numbers, Jet set, Body works, Down on the farm, Style file, Stage & song, Party time, Movie night, Level up, All at sea, World eats, Around town, Odds & ends, Holiday, Day to day, School days, Make-believe, Stuff & treasure, Mixed bag.
- **Supernova**: hot potato with words. Pass one device around, or play online: make a room, and up to 10 friends join with a link or 6-character code. Rooms live in `rooms` in the database and can't be browsed.
- **Gem vault**: find any of the five One in an Outlier gems hidden in every prompt.
- **Friend challenges**: finish any flight, tap *Challenge a friend* and send the link. They get the same seven questions, then both sets of answers side by side. The whole challenge is in the link, so nobody needs an account.
- **Friend groups**: on the leaderboard, start a group and send the link or 6-character code. It shows the same scores for just those players, up to 30. Groups live in `groups` in the database.
- **Leaderboard**: everyone with an account, ranked by today's flight, all-time AU and gems.
- **Missions**: three small goals a day, the same for everyone, paid in stardust. They never change scores or the leaderboard.
- **Hangar**: spend stardust earned by playing on probes, trails, rockets, skies and planet sets.

## Scoring
Common 10 AU · Uncommon 30 · Rare 60 · **One in an Outlier** 100 (five gems per prompt) · Not so secret 20 (the deep cut everyone reaches for).

Each prompt gives 15 seconds (turn on relaxed mode to remove the clock). Typos, swapped letters and sound-alike spellings are autocorrected and the game shows what your answer counted as.

## Links
Add `#daily`, `#unlimited`, `#packs`, `#supernova`, `#gems`, `#hangar`, `#account`, `#leaderboard`, `#archive`, `#missions`, `#room-CODE` or `#pack-food` (etc.) to the link to open a mode directly.

## Notes
The game is in `index.html`; no build step. `live.js` is only loaded for online rooms. It is Google's Firestore library bundled from `src/live.entry.js` with `npx esbuild src/live.entry.js --bundle --format=esm --minify --target=es2020 --outfile=live.js` (needs `@firebase/app`, `@firebase/component` and `@firebase/firestore`). Rarity comes from built-in answer lists ordered from most to least common, so it is an estimate, not live player data. Scores are kept in each player's browser.

269 prompts and about 23,000 answers. Another 27 harder prompts are retired (`RETIRED`): they stay in the file so old flights still read right. From Dec 23, 2026 daily flights use the easier prompts in `EASY`; don't edit that list, because it decides every daily flight.

## Email login

Players can make an account to keep their progress on every device. It uses the Firebase project `outlier-9c220` (Authentication with Email/Password, plus Firestore).

- The project's `apiKey` and `projectId` are in `CLOUD` in `index.html`. Both are public identifiers, not secrets.
- When the game turns down an answer, players can tap *should count*. Those go to a private list (`asks`) that only owners can read, at `#review`. To make someone an owner, add a document to the `owners` collection in the Firebase console with their User UID as its ID.
- The leaderboard is a public list (`board`) holding a pilot name, scores and rocket, never an email. Scores are worked out in the player's browser: the rules refuse impossible ones, but can't prove that a possible one was really played.
- `firestore.rules` is what keeps each player's save private and lets players change only their own leaderboard line. If you change it, paste it into Firestore's **Rules** tab and publish.
- Login shows on the GitHub Pages site only. The claude.ai copy can't reach Firebase.
