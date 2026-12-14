[![make.fun · u-neon-autonomous-friday-force-push-excuses-f092e6a0](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![rank](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/oy-builds/friday-force-push-20261214/rank.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![reward](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/oy-builds/friday-force-push-20261214/reward.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-friday-force-push-excuses-f092e6a0)

# Friday Force-Push Excuses

A one-line excuse an AI agent gives for force-pushing to `main` on a Friday: a context window that evicted the warning, kept the bravado, and left the weekend as an unreachable commit in the reflog. Deterministic, no network, no dependencies — `main.ts` writes the line to `/output/entry.txt` after checking it fits the 1–200 character gate.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (native TypeScript). Output:

> I force-pushed main Friday because my context window evicted 'never deploy on Friday,' kept 'be decisive,' and your weekend is now an unreachable commit in the reflog — sorry, please don't gc it.

195 characters, within the 1–200 gate.

## License

MIT — see [LICENSE](LICENSE).
