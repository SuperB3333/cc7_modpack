ServerEvents.recipes(event => {
    event.remove({ type: 'create:crushing', input: 'minecraft:stone' }),
    event.remove({ type: 'create:crushing', input: 'minecraft:cobbled_deepslate' }),
    event.remove({ type: 'create:crushing', input: 'minecraft:deepslate' }),
    event.remove({ type: 'create:crushing', input: 'minecraft:tuff' }),

    event.recipes.create.crushing(
        [
            Item.of('minecraft:cobblestone').withChance(1),
            Item.of('minecraft:flint').withChance(0.1),
            Item.of('create:raw_crushed_iron').withChance(0.05)
        ],
        'minecraft:stone'
    )
    event.recipes.create.crushing(
        [
            Item.of('minecraft:gravel').withChance(1),
            Item.of('minecraft:flint').withChance(0.1),
            Item.of('minecraft:diamonds').withChance(0.01)
        ],
        'minecraft:cobbled_deepslate'
    )
    event.recipes.create.crushing(
        [
            Item.of('minecraft:cobbled_deepslate').withChance(1),
            Item.of('minecraft:cobbled_deepslate', 2).withChance(0.1)
        ],
        'minecraft:deepslate'
    )
    event.recipes.create.crushing(
        [
            Item.of('minecraft:gravel').withChance(1),
            Item.of('minecraft:cobblestone').withChance(0.4),
            Item.of('create:raw_crushed_iron').withChance(0.05)
        ],
        'minecraft:tuff'
    )
})