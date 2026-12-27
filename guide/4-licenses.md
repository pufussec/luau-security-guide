# 4. License checks

Almost every home-made key system looks like this:

```lua
local ok = game:HttpGet("https://example.com/check?key=" .. key) == "valid"
if not ok then return end

startPremium()
```

There are three ways past it, and none takes long:

- delete the `if`;
- replace the HTTP function with one that always returns `"valid"`;
- ignore the check and call `startPremium` directly.

Obfuscating this makes the first one harder. The second still works, because the script trusts an answer that the person controls.

## What the design is missing

The whole script is already on their machine, premium part included. The check guards a door in a house they are standing inside.

**Deliver instead of unlocking.** Send the premium code only after your server accepts the key. Someone without a key then has nothing to unlock, because the code isn't there.

```
bad:   everyone gets everything, plus a check
good:  key accepted  ->  server sends the script
       key refused   ->  server sends an error
```

The same goes for a free version. Don't ship the paid features switched off. Ship a file that doesn't contain them.

## Keep it honest after delivery

Somebody with a valid key can still share what they received. Some things help:

- **Limit simultaneous use.** One key running on forty machines is a shared key.
- **Bind to a device, with a way out.** People change computers. If a reset takes a ticket and two days, you will lose real customers.
- **Check again while it runs,** so a key you revoke actually stops. Forgive a few failures, because home internet drops.
- **Make copies traceable.** If each buyer's copy carries its own ID, a leaked file tells you where it came from.
- **Use the server's clock.** `os.time()` comes from the player's computer.

## Be fair to the people who paid

Every rule above also hits honest buyers. Tell them why something failed ("this key is in use on another device"), forgive short disconnections, and don't treat a VPN as proof of anything.

## Doing it yourself, or not

You can build this with a small server and a database. It is a good project, and then you have to keep it running. It is also what Pufus does: the key is checked before a build exists, and free builds don't contain the premium code. The [documentation](https://docs.pufus.win) covers it.

Next: [What obfuscation can and can't do](5-obfuscation.md)
