# Changelog

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [1.6.1] - 2027-01-02

### Fixed

- The app icon, the browser tab and the app menu show the word card on the forehead.
- Phones that crop the app icon to a circle no longer cut off its edges.

## [1.6.0] - 2027-01-02

### Added

- A menu with all of Melkoh's apps: tap the logo beside the title to open another one in a new tab.

### Changed

- The title is a little smaller on narrow phones, so it fits beside the logo.

## [1.5.1] - 2026-12-29

### Added

- The MIT license

## [1.5.0] - 2026-12-29

### Added

- Smooth animations across the hub, Heads Up and Impostor: screens, cards, lists and buttons ease or spring into place.
- Opening a game grows its card into the page, and going back shrinks it, in browsers that support it.
- The animations are off when the device asks for reduced motion.

### Changed

- The time bar in Heads Up moves more smoothly.

## [1.4.0] - 2026-12-29

### Added

- Offline play. After one visit with a connection, the hub and every game work without internet.

### Changed

- With a very slow connection, the saved copy of a page opens after 3 seconds instead of waiting.
- New releases show up the next time a page is opened with a connection, instead of up to 10 minutes later.

## [1.3.0] - 2026-12-29

### Added

- Games can be added to a phone's home screen as one app. It opens on the hub, full screen, with both games inside.
- An app icon, also shown in the browser tab.

## [1.2.1] - 2026-12-29

### Fixed

- Impostor: the yellow Next and Accuse buttons could be cut off on iPhones.

## [1.2.0] - 2026-12-29

### Added

- Impostor, a second game at /impostor for 3 to 10 players on one phone. Everyone sees the same secret word except one player, who has to bluff. It uses the Heads Up decks and is available in all 10 languages.
- An Impostor card on the games hub.

### Changed

- The word decks and common layout are now shared by both games. Heads Up looks and plays as before.

## [1.1.0] - 2026-12-29

### Added

- Four new Heads Up decks: Countries, Video Games, Fairy Tales & Myths, and Nature & Weather.
- 25 more words in each of the 12 existing decks, so every deck now has 50 words in all 10 languages.

### Changed

- Deck cards are slightly shorter on large screens, so all 16 decks fit without scrolling on most of them.

## [1.0.0] - 2026-12-29

First versioned release. The site is now a games hub at [games.melkoh.dev](https://games.melkoh.dev/), with Heads Up as its first game.

### Added

- A hub page that lists the games, in all 10 languages.
- The language you pick carries over between the hub and the games.
- Keyboard instructions for playing Heads Up on a computer.
- Automatic checks on every pull request.

### Changed

- Heads Up moved to [/heads-up/](https://games.melkoh.dev/heads-up/) and has a new phone-first design.
- The word always runs along the long edge of the phone, even with rotation locked, and is sized to fill the screen.
- The background drains as time runs out, and the whole screen changes for "Got it" and "Pass".

### Fixed

- Tilting to answer now works whichever way round the phone is held.
- Raising the phone at the start of a round no longer counts as an answer.

[1.6.1]: https://github.com/Melkoh02/games/releases/tag/v1.6.1
[1.6.0]: https://github.com/Melkoh02/games/releases/tag/v1.6.0
[1.5.1]: https://github.com/Melkoh02/games/releases/tag/v1.5.1
[1.5.0]: https://github.com/Melkoh02/games/releases/tag/v1.5.0
[1.4.0]: https://github.com/Melkoh02/games/releases/tag/v1.4.0
[1.3.0]: https://github.com/Melkoh02/games/releases/tag/v1.3.0
[1.2.1]: https://github.com/Melkoh02/games/releases/tag/v1.2.1
[1.2.0]: https://github.com/Melkoh02/games/releases/tag/v1.2.0
[1.1.0]: https://github.com/Melkoh02/games/releases/tag/v1.1.0
[1.0.0]: https://github.com/Melkoh02/games/releases/tag/v1.0.0
