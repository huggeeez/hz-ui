local lasttext = {}

exports("showInteraction", function(text, type)
    if not type then type = "info" end
    lasttext = text
    SendNUIMessage({
        type = "open",
        text = text,
        color = type,
    })
end)

exports("hideInteraction", function(type)
    type = type and type or "info"
    SendNUIMessage({
        type = "close",
        text = lasttext,
        color = type,
    })
end)

-- ===== Timer / countdown =====
local timerGeneration = 0

exports("showTimer", function(label, seconds, hint)
    timerGeneration = timerGeneration + 1
    local myGeneration = timerGeneration

    SendNUIMessage({
        type = "timerOpen",
        label = label,
        seconds = seconds,
        hint = hint,
    })

    CreateThread(function()
        local remaining = seconds

        while myGeneration == timerGeneration and remaining > 0 do
            Wait(1000)

            if myGeneration ~= timerGeneration then return end

            remaining = remaining - 1

            SendNUIMessage({
                type = "timerUpdate",
                seconds = remaining,
            })
        end

        if myGeneration == timerGeneration then
            SendNUIMessage({ type = "timerClose" })
        end
    end)
end)

exports("hideTimer", function()
    timerGeneration = timerGeneration + 1
    SendNUIMessage({ type = "timerClose" })
end)