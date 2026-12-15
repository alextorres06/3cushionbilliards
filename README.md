# Garage Billiards

A three-cushion billiards trainer for phones. The goal is to help players improve their real-life game, so the
physics aims to behave like a real carom table: spin, cloth friction, ball-to-ball throw and spin-aware cushions.

## Play the prototype

Open `index.html` in a browser (phone or desktop) for the intro page, then tap Play. The game is landscape only: on a phone held upright it asks you to turn it sideways. Drag on the table to aim, set where the
cue tip hits the ball, choose power and shoot. The shot report lists every cushion contact in diamonds.

## Layout

| Path | What it is |
| --- | --- |
| `src/physics.js` | Physics engine, plain math with no dependencies. SI units, 3D ball spin. |
| `src/game.html` | Game UI template. `/*PHYSICS*/` is replaced with the engine at build time. |
| `index.html` | Intro page with the garage artwork (hand-written, no build step). |
| `play.html` | Built, self-contained game page. Rebuild with `python3 tools/build.py`. |
| `tests/test_physics.js` | Sanity checks. Run with `node tests/test_physics.js`. |

## Physics model

- Table 2.84 m by 1.42 m, nose to nose. Ball radius 30.75 mm, mass 210 g.
- Ball on cloth: sliding friction until the contact point stops slipping, then rolling resistance. Side spin decays slowly.
- Cue strike: offset from centre gives side spin, draw or follow. Optional cue deflection (squirt).
- Ball to ball: impulse with restitution and friction, so cut shots throw the object ball slightly.
- Cushion: impulse at a contact point above the ball centre, with friction. Running english widens the rebound angle and
  reverse english shortens it and kills speed. Restitution drops with impact speed.
- Rule: a point needs the cue ball to touch both other balls, with at least three cushions before the second one.

The constants (cushion bounce, cloth speed, deflection) are estimates for a tournament carom table and are meant to be tuned.

## Roadmap

- Practice drills: bank shots, diamond-system exercises.
- Port the engine to Unity (C#) for iOS and Android builds.

## Full screen on phones
- **Android (Chrome):** Menu > Full screen > Enter full screen (it also locks landscape), or Install app / Add to Home screen to always start full screen.
- **iPhone (Safari):** Safari cannot hide its toolbar from a web page. Tap Share > Add to Home Screen and open the game from that icon.
The web app manifest and icons need the game to be served over a real URL (for example GitHub Pages).

## Language
English and Spanish. Toggle with EN / ES on the intro screen or under Menu > Language in the game; the choice is remembered, and the first visit follows the browser language. All strings live in `src/i18n.js`.
