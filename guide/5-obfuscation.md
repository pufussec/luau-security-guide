# 5. What obfuscation can and can't do

We make an obfuscator, so take this chapter as coming from someone who wants you to use one. It is still not magic.

## What it does well

- Stops the person who copies and the person who edits, which is most people.
- Makes reading the logic slow and unpleasant.
- Gives you time. If you update every week and a crack takes two, you are ahead.

## What it doesn't do

- **Hide what the script does.** Requests, instances created and functions called can all be watched from outside.
- **Protect a secret.** See [chapter 2](2-secrets.md).
- **Fix a trusting server.** If the remote accepts any price, nobody needs your source.
- **Last forever.** A file that never changes can be studied for as long as somebody cares.

Be careful with anyone who promises code that can't be cracked. Ask them what happens to the script that was released a year ago.

## Things that make it work better

**Keep it changing.** One static file shared by everyone gives an attacker one target. Different builds and frequent updates mean yesterday's work doesn't carry over.

**Send less.** Code that isn't in the file can't be recovered from it.

**Mind the speed.** Protected code costs more to run. Keep heavy work out of `RenderStepped`, store globals in locals before a loop, and measure on a weak phone.

```lua
local floor = math.floor

for i = 1, #list do
    list[i] = floor(list[i])
end
```

**Test the protected version.** Try it on every platform you support, not only on your own computer.

**Keep the original safe.** Obfuscation can't be undone by you either. Use a private repository.

## Where it isn't welcome

Check the rules of the place where you publish. Some stores and communities refuse code that can't be reviewed, and that is a reasonable rule. Obfuscated code from a stranger deserves suspicion too, so read what you run when you can.

Next: [Release checklist](checklist.md)
