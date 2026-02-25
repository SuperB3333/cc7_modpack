ServerEvents.recipes(event => {
    event.remove({ type: 'create:crushing', input: 'minecraft:obsidian' }),
    
    event.recipes.create.crushing(
        [
            Item.of('create:powdered_obsidian').withCount(3),
            Item.of('minecraft:obsidian').withChance(0.75),
            Item.of('minecraft:diamond').withChance(0.05)
        ],
        'minecraft:obsidian'
    )
})