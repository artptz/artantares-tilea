Hooks.once("setup", () => {
    if (Object.hasOwn(game.wfrp4e.config.subspecies?.human ?? {}, "tilean")) {
        console.log("Antares Tilea | Tilean subspecies already exists; keeping existing config");
        return;
    }
    
    let config = {
        subspecies : {
            human  :{}
        }
        
    }
    
    config.subspecies.human["tilean"] = {
        name : "Tilean",
        skills : [
            "Art (Any One)",
            "Charm",
            "Cool",
            "Entertain (Storytelling)",
            "Gossip",
            "Haggle",
            "Language (Estalian)",
            "Language (Reikspiel)",
            "Lore (Tilea)",
            "Melee (Basic)",
            "Ranged (Crossbow)",
            "Sail"
        ],
        talents : [
            "Sharp, Suave",
            "Gregarious, Sea Legs",
            "City Traits",
            2
        ]
    }
    
    mergeObject(game.wfrp4e.config, config);

    console.log("Antares Tilea | Tilean City State subspecies loaded");
})
