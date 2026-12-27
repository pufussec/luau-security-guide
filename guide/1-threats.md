# 1. Know what you are up against

"Is my script safe?" has no answer until you say safe from whom. Three kinds of people matter in practice.

**The one who copies.** They press save, change the name in the title and post it as their own. They won't read your code. Not handing out a readable file already stops them, and they are the majority.

**The one who edits.** They open the file, search for `key`, `webhook` or `premium`, and change the line. They know some Lua and have an evening to spend. Most cracked scripts were cracked by this person.

**The one who analyses.** They watch what the script does while it runs, log every call, and rebuild the logic from there. They are rare and patient, and no client-side protection stops them forever. You make the work long, and you make the result get old quickly.

## What they can do on their own machine

- Read any file you send, and any string that exists in memory at some point.
- Replace functions. `print`, HTTP functions and `os.time` can all be swapped for a version that logs or lies.
- See every request the script makes, with address, headers and body.
- Run your script a thousand times, changing one thing each time.

## What they can't do

- Read code that never left your server.
- Change a decision made on your server.
- Use a feature whose code they never received.

Keep the second list in mind. Good designs move things from the first list to the second.

## Pick what to protect

Not every line deserves the same care. Ask which part would hurt if it were public tomorrow. It is usually one algorithm, a set of offsets, or the premium features. Put your effort there.

Next: [Secrets and webhooks](2-secrets.md)
