local storage = game:GetService("ReplicatedStorage")
local server = game:GetService("ServerScriptService")

local guard = require(server.RemoteGuard)
local buy = storage.Buy


local prices = {
    sword = 100,
    shield = 80,
}



buy.OnServerEvent:Connect(function(player, item, amount)
    if not guard.rate(player, "buy", 5, 1) then return end
    if not guard.text(item, 20) then return end
    if not guard.int(amount, 1, 50) then return end

    local price = prices[item]
    if not price then return end

    local stats = player:FindFirstChild("leaderstats")
    local coins = stats and stats:FindFirstChild("Coins")
    local total = price * amount

    if not coins or coins.Value < total then return end

    coins.Value -= total
    print(player.Name, "bought", amount, item)
end)
