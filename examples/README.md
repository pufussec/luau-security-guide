# Examples

**`remote-guard.luau`** is a `ModuleScript`. Put it in `ServerScriptService` with the name `RemoteGuard`. `shop.server.luau` shows how to use it, with a `RemoteEvent` called `Buy` in `ReplicatedStorage`.

**`webhook-relay.mjs`** needs Node 20 or newer. Copy `relay.example.json` to `relay.json`, paste your webhook there and run:

```
node webhook-relay.mjs
```

Then send a `POST` to `/report` with `{ "user": "name", "text": "message" }`.

If the relay runs behind Cloudflare, nginx or something similar, every request seems to come from the same address, and everyone shares one limit. Read the visitor's address from the header your proxy sets. Only do that when the relay can't be reached without the proxy, because anyone can write that header.
