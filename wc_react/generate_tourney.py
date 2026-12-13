bots = [
    "BotniaAndHerzebotvina"
    , "BotThatDoesStuff"
    , "ThinkingBot"
    , "OnePointFiveMoveBot"
    , "Botkrieg"
    , "Egbot"
    , "KamikazeBot"
    , "ThinkingBotII"

    , "TwoMoveBot"
    , "BotWithAClock"
    , "LaserBot"
    , "BotByTheBook"
    , "NearsightedBot"
    , "ColinMcBot"
    , "WeightingBot"
    , "ChatterBot"

    , "G2EBot"
    , "BotsAndLadders"
    , "MercenaryBot"
    , "EqualityBot"
    , "MigratingBot"
    , "BottusMaximus"
    , "SelfCenteredBot"
    , "BotWithAPlot"

    , "OneMoveBot"
    , "Abilibot"
    , "Bot618"
    , "LazyBot"
    , "BotsLimited"
    , "ChristopherColumbot"
    , "SavageBeastBot"
    , "Bloodbot"
]

bots2 = [
    "BotniaAndHerzebotvina"
    , "BotThatDoesStuff"
    , "ThinkingBot"
    , "OnePointFiveMoveBot"
    , "Botkrieg"
    , "Egbot"
    , "KamikazeBot"
    , "ThinkingBotII"

    , "TwoMoveBot"
    , "BotWithAClock"
    , "LaserBot"
    , "BotByTheBook"
    , "NearsightedBot"
    , "ColinMcBot"
    , "WeightingBot"
    , "ChatterBot"

    , "G2EBot"
    , "BotsAndLadders"
    , "MercenaryBot"
    , "EqualityBot"
    , "MigratingBot"
    , "BottusMaximus"
    , "SelfCenteredBot"
    , "BotWithAPlot"

    , "OneMoveBot"
    , "Abilibot"
    , "Bot618"
    , "LazyBot"
    , "BotsLimited"
    , "ChristopherColumbot"
    , "SavageBeastBot"
    , "Bloodbot"
]

gameModes = [
    "Wacky"
    , "Fusion"
    , "Landmine"
    , "Atomic"
    , "Reincarnating"
    , "Fragile"
    , "Normal"
]

with open("S1_WCMarathon.csv", "w") as f:
  for bot in bots:
    for bot2 in bots2:
      if bot != bot2:
        for gameMode in gameModes:
            f.write(f"{bot},{bot2},{gameMode}\n")
    bots2.remove(bot)