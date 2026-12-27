# 2. Secrets and webhooks

A Discord webhook address is a password. Whoever has it can post in your channel as the webhook, and can also delete it, with a single request and no login.

So this is a leak, even if the file is obfuscated:

```lua
local hook = "https://discord.com/api/webhooks/ID/TOKEN"
```

## Things that don't fix it

**Splitting the string.** `"https://disc" .. "ord.com/..."` hides it from a text search. The full address still exists when the request goes out.

**Base64, or a home-made cipher.** The script has to decode it to use it. Whoever runs the script can print the result.

**Obfuscation alone.** Nobody needs to read your code to get the address. Logging the HTTP function is enough.

The rule is simple: if the client makes the request, the client knows the address.

## What does

Put something of yours in the middle. The script talks to your server, and your server talks to Discord.

```
script  ->  your server  ->  Discord
```

The person can still find your server's address and send junk to it. The difference is that you now decide what gets through. On that server:

- Build the message there. Accept a few fields, not a whole Discord payload.
- Limit requests per address and per player.
- Cap the length of every field, and send `allowed_mentions: { parse: [] }` so nobody pings `@everyone` through you.
- Accept only the method you use.

[`examples/webhook-relay.mjs`](../examples/webhook-relay.mjs) does all of this in one file, with no dependencies. To run it on Cloudflare and not on your own server, use [discord-webhook-relay](https://github.com/pufussec/discord-webhook-relay).

If you would rather not run a server, Pufus has [shielded proxies](https://pufus.win) that keep the real address out of the script.

## On Roblox servers

A `Script` in `ServerScriptService` is never sent to players, so the risk there is different: other people on your team, stolen place files, and free models with a backdoor. Keep keys in the experience's secrets store and read them with `HttpService:GetSecret()`, so the value isn't in the place file at all.

A `ModuleScript` in `ReplicatedStorage` **is** sent to players, even when only the server requires it. People leak keys this way all the time.

## It already leaked

1. Delete the webhook or revoke the key. Do this first.
2. Create a new one, in a place that players can't read.
3. Look at your old releases. An old version with the new secret is a new leak.
4. If it was ever in Git, treat it as public. Removing the line doesn't remove it from the history.

[luau-leakcheck](https://github.com/pufussec/luau-leakcheck) finds the common ones before you publish.

Next: [Remotes and server events](3-remotes.md)
