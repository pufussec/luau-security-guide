# 3. Remotes and server events

This is the part that breaks games. An exploiter doesn't need your source to fire a remote. They need its name, and they can list those.

## The mistake

```lua
buy.OnServerEvent:Connect(function(player, item, price)
    player.leaderstats.Coins.Value -= price
    give(player, item)
end)
```

The client sends the price. Someone sends `0`, and someone else sends `-1000000` and gets paid for shopping.

## The rule

The client says what it **wants**. The server works out everything else.

```lua
buy.OnServerEvent:Connect(function(player, item)
    if type(item) ~= "string" then return end

    local price = prices[item]
    if not price then return end

    local coins = player.leaderstats.Coins
    if coins.Value < price then return end

    coins.Value -= price
    give(player, item)
end)
```

## What to check, in order

1. **Type.** You may get a table where you expected a string. `typeof` for Roblox types, `type` for the rest.
2. **Range.** Is the number whole, positive and below a sane limit? Remember `NaN`: it fails every comparison, so `if n < 0 then return end` lets it through. `n ~= n` is true only for `NaN`.
3. **Permission.** Does this player own the thing they are changing?
4. **State.** Are they alive, close enough and in the right round?
5. **Rate.** Is this the hundredth call this second?

[`examples/remote-guard.luau`](../examples/remote-guard.luau) has the type, range and rate checks ready to use. [remote-guard](https://github.com/pufussec/remote-guard) is the complete version.

## Don't punish too fast

Bad arguments can come from lag, an old client or your own bug. Ignore the call and log it. Kick only for things that can't happen by accident, and avoid automatic permanent bans.

## FiveM

Same idea, other names. Any client can call `TriggerServerEvent` with anything.

```lua
RegisterNetEvent("shop:buy", function(item)
    local src = source
    local price = prices[item]
    if not price then return end

    if not takeMoney(src, price) then return end
    giveItem(src, item)
end)
```

[fivem-event-guard](https://github.com/pufussec/fivem-event-guard) does these checks for you.

Save `source` in a local on the first line. It is a global, and after a `Wait` or a callback it may belong to another player.

`client_scripts` and `shared_scripts` are downloaded by everyone who joins. Prices can live there for the interface, but the server needs its own copy and must use that one.

Next: [License checks](4-licenses.md)
