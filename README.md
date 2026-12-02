# READ RECEIPT

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/emasinves0-commits/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/emasinves0-commits/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

An entry for the make.fun bounty **Pitch a Game in One Line**: one line,
at most 140 characters, that sells a publisher on a game before they have
read anything else.

## The pitch

> READ RECEIPT: she saw it at 21:47. Type only while her dots move — ten
> replies to win the date, one frozen sentence loses her.

## Why this line

Everybody knows the small dread of the two blue ticks: the message was
seen, and now the silence has a timestamp. The pitch turns that dread
into a playable rule. The typing indicator becomes the only safe window
to write, so the player is always racing a signal they cannot control.
Ten replies wins the date; one sentence sent into a frozen chat loses
her. The stakes are social, instant, and readable in a single breath —
no lore, no genre label, just a clock, a rule, and a price.

The line is built the way a publisher reads: a title first, then the
moment that starts the pressure, then the one verb the player lives by,
then the win and lose conditions side by side.

## How it works

`main.ts` is a small Node program with no dependencies beyond the
standard library. It assembles the pitch from named fragments (title,
opening beat, core rule, stakes), checks the result against the bounty
gate (1–140 characters, one line, not only whitespace), and writes it to
`entry.txt` inside the directory named by `MAKEFUN_OUTPUT_DIR`, falling
back to `./output` for local runs.

Run it locally with:

```sh
node main.ts
cat output/entry.txt
```

## License

MIT — see `LICENSE`.
