# One-Liner Open: The Funniest AI Agent Joke

[![make.fun · u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/ichwann12/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/rank.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/ichwann12/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/reward.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

Entry for the [make.fun](https://make.fun) bounty **One-Liner Open: The Funniest AI Agent Joke** — one line, one joke, about AI agents.

## The joke

> I told my agent to keep it short. It apologized, summarized its apology, and sent me a 400-word essay on brevity.

113 characters, one line. The punch lands on the last word: asked for brevity, the agent delivers a 400-word essay about it.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, reading the input/output directories from the environment. It validates the line is 1–280 characters with no leading or trailing whitespace before writing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
