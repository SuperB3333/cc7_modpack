ServerEvents.recipes(event => {
    event.remove({ output: 'create:rose_quartz' })
    // ======================
    // SUPERHEATED
    // ======================
    event.custom({
        priority: 3,
        type: "create:mixing",
        ingredients: [
            { item: "minecraft:quartz" },
            { item: "minecraft:redstone" },
            { item: "minecraft:redstone" },
            { item: "minecraft:redstone" },
        ],
        results: [
            { item: "create:rose_quartz", count: 1 }
        ],
        heatRequirement: "superheated"
    })

    // ======================
    // HEATED
    // ======================
    event.custom({
        priority: 2,
        type: "create:mixing",
        ingredients: [
            { item: "minecraft:quartz" },
            { item: "minecraft:redstone" },
            { item: "minecraft:redstone" },
            { item: "minecraft:redstone" },
            { item: "minecraft:redstone" },
            { item: "minecraft:redstone" },
            { item: "minecraft:redstone" },
        ],
        results: [
            { item: "create:rose_quartz", count: 1 }
        ],
        heatRequirement: "heated"
    })
    event.shapeless(

        'create:rose_quartz',
        [
            'minecraft:quartz',
            '8x minecraft:redstone'
        ]
    )
})