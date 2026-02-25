ServerEvents.recipes(event => {

    // ======================
    // HEATED
    // ======================

    event.custom({
        type: "create:mixing",
        ingredients: [
            { item: "minecraft:andesite" },
            { item: "minecraft:iron_nugget" }
        ],
        results: [
            { item: "create:andesite_alloy", count: 2 }
        ],
        heatRequirement: "heated"
    })

    event.custom({
        type: "create:mixing",
        ingredients: [
            { item: "minecraft:andesite" },
            { item: "create:zinc_nugget" }
        ],
        results: [
            { item: "create:andesite_alloy", count: 2 }
        ],
        heatRequirement: "heated"
    })

    // ======================
    // SUPERHEATED
    // ======================

    event.custom({
        type: "create:mixing",
        ingredients: [
            { item: "minecraft:andesite" },
            { item: "minecraft:iron_nugget" }
        ],
        results: [
            { item: "create:andesite_alloy", count: 4 }
        ],
        heatRequirement: "superheated"
    })

    event.custom({
        type: "create:mixing",
        ingredients: [
            { item: "minecraft:andesite" },
            { item: "create:zinc_nugget" }
        ],
        results: [
            { item: "create:andesite_alloy", count: 4 }
        ],
        heatRequirement: "superheated"
    })

})
