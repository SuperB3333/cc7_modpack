ServerEvents.recipes(event => {
    event.custom({
        type: "create:mixing",
        ingredients: [
            { item: "minecraft:copper_ingot" },
            { item: "#forge:ingots/zinc" }
        ],
        results: [
            { item: "create:brass_ingot", count: 3 }
        ],
        heatRequirement: "superheated"

    })
})