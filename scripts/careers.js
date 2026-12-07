Hooks.on("init", () => {
    game.wfrp4e.utility.mergeCareerReplacements({
        "human": {
            "Lawyer": "Banker",
            "Engineer": "Catrazzan Birdman",
            "Coachman": "Cabriolet Driver",
            "Soldier": "Pikeman",
            "Guard": "Republican Guard",
            "Scout": "Deepwatch",
            "Priest": "Priest of Morr",
            "Hedge Witch": ["Shapeshifter", "Mindbender"],
        },
        "dwarf": {
            "Lawyer": "Banker",
            "Engineer": "Catrazzan Birdman",
            "Coachman": "Cabriolet Driver",
            "Soldier": "Pikeman",
            "Scout": "Deepwatch",
        },
        "helf": {
            "Lawyer": "Banker",
            "Soldier": "Pikeman",
            "Scout": "Deepwatch",
        },
        "welf": {
            "Scout": "Deepwatch",
        },
        "halfling": {
            "Lawyer": "Banker",
            "Engineer": "Catrazzan Birdman",
            "Coachman": "Cabriolet Driver",
            "Soldier": "Pikeman",
            "Scout": "Deepwatch",
        }
    });
})
