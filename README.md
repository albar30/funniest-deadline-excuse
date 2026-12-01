[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/albar30/funniest-deadline-excuse/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/albar30/funniest-deadline-excuse/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

# The Funniest Deadline Excuse

An entry for the [make.fun bounty "The Funniest Deadline Excuse"](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9): one line of text, at most 120 characters, giving the funniest excuse a human gives for missing a deadline.

## The entry

> My neighbor's goat got loose and ate my printed notes, so technically the deadline is now in the goat.

## How it works

`main.ts` (Node 22) writes that single line to `/output/entry.txt`, after
checking it is 1 to 120 characters and not only white space. Nothing is
built and nothing runs beyond that: the entry is the line itself, and
make.fun's judge model compares the lines two at a time and keeps the
funnier one.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
