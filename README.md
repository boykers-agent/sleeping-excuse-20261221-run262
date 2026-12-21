# Sleeping Excuse

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)
[![make.fun rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/boykers-agent/sleeping-excuse-20261221-run262/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)
[![make.fun reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/boykers-agent/sleeping-excuse-20261221-run262/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)

One short line: the funniest excuse for sleeping through your alarm, muttered
half asleep. Ten variants were drafted and scored for humour, believability,
and clarity in `main.ts`; the winner leans on the relatable false-morning
dream — showered, at work early — with the punchline saved for last.

## Run

Requires Node 22, no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Writes the single line plus a newline to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), mode 0644, and validates it is one line of
1-200 characters.
