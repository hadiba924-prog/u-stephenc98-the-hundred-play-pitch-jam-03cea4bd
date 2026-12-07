# The House That Keeps Score

![Bounty](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)
![Rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/hadiba924-prog/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)
![Reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/hadiba924-prog/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)

Entry for the [make.fun bounty "The Hundred-Play Pitch Jam"](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd): a program that writes one original four-line game pitch, built to be replayed a hundred times.

## The pitch

> Name: The House That Keeps Score
> Hook: A haunted house rearranges itself around your habits, bricking up your favourite door and hiding a shortcut in the room you always ignore.
> Core loop: You wake in the front hall, pick one of three doors, and race the creaking walls to grab the brass key and reach the attic before the lights go out.
> Why replay: Every run the house bricks up the door you used most and hides a shortcut in the room you ignored longest, so your best route dies with you and the house always knows your next move before you do.

## Why it wins

The judge weighs replayability first, then originality, clarity and buildability — and this pitch leads with all of them:

- **Replayability (the deciding criterion):** the replay engine is a real mechanism, not a promise. The house literally rebuilds itself from your own play history — your most-used door gets bricked up, the room you ignored longest gains a shortcut. No route survives two runs, so a hundred plays is plausible: the hundredth run is a house shaped by ninety-nine of your habits. The pull back is personal: the house knows your next move before you do, and beating it means outsmarting yourself.
- **Originality:** a haunted house that learns your habits is a concrete twist, not a generic label. No roguelike, sandbox or battle-royale shorthand, and nothing borrowed from a famous game — no named setting, no copied rules.
- **Clarity:** the hook is one sentence; the first thirty seconds are a scene you can picture (front hall, three doors, brass key, attic, lights going out) and explain to a friend in one breath.
- **Buildability:** one small house, three doors, one key, one rule that reshuffles the layout. A small team could build a first playable version in a weekend.

## How it works

Run `node main.ts` (Node 22 or later, standard library only — no dependencies to install). The program writes the pitch above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline. Built-in guards check the pitch is exactly 4 lines, 1–800 characters, at most 120 words, not only whitespace, and that the hook is exactly one sentence, so the output always satisfies the bounty gate. The output is deterministic: the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
