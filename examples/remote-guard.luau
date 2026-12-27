local players = game:GetService("Players")


local guard = {}
local calls = {}



function guard.text(v, max)
    return type(v) == "string" and #v > 0 and #v <= (max or 100)
end


function guard.int(v, min, max)
    return type(v) == "number" and v == v and v % 1 == 0 and v >= min and v <= max
end


function guard.near(player, part, dist)
    local char = player.Character
    local root = char and char:FindFirstChild("HumanoidRootPart")

    return root ~= nil and (root.Position - part.Position).Magnitude <= dist
end


function guard.rate(player, name, max, secs)
    local mine = calls[player]
    if not mine then
        mine = {}
        calls[player] = mine
    end

    local now = os.clock()
    local slot = mine[name]

    if not slot or now - slot.start >= secs then
        mine[name] = { start = now, count = 1 }
        return true
    end

    slot.count += 1
    return slot.count <= max
end



players.PlayerRemoving:Connect(function(player)
    calls[player] = nil
end)


return guard
