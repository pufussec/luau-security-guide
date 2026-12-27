# Luau security guide

Practical notes on protecting Lua and Luau scripts: what actually goes wrong, what helps, and what only looks like it helps.

It is written for people who ship scripts to machines they don't control. That covers Roblox games, paid scripts, and FiveM or Garry's Mod resources.

## The short version

1. If code runs on someone's machine, assume they can read it, change it and lie about the result.
2. Never ship a secret. Not split in two, not in base64, not obfuscated.
3. Decide things on a server. The client asks, the server answers.
4. A key check that returns `true` or `false` is one edit away from always returning `true`.
5. Obfuscation buys time. It is worth having, and it does not replace the four points above.

## Chapters

| | |
|---|---|
| [1. Know what you are up against](guide/1-threats.md) | Who takes scripts apart, and how much effort they put in |
| [2. Secrets and webhooks](guide/2-secrets.md) | Why webhooks get deleted, and where to put them instead |
| [3. Remotes and server events](guide/3-remotes.md) | Checking what the client sends, on Roblox and FiveM |
| [4. License checks](guide/4-licenses.md) | Why most key systems fall in minutes |
| [5. What obfuscation can and can't do](guide/5-obfuscation.md) | Honest expectations |
| [Release checklist](guide/checklist.md) | Read it before you publish |

The code in [`examples`](examples) is small on purpose. Copy it and change it.

## Who writes this

We make [Pufus](https://pufus.win), a service that hosts, protects and licenses Lua scripts, so we have an opinion about some of this. Most of the guide needs no service at all, and where we mention ours, we say so.

Something wrong or missing? Open an issue. If you found a security problem in Pufus itself, please tell us in private on [Discord](https://discord.gg/ZnjkvEZH5u) and not here.

## License

MIT. Use it, translate it, quote it.
