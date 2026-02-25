ServerEvents.recipes(event => {

    // Remove vanilla / existing recipes
    event.remove({ type: 'create:splashing', input: 'minecraft:gravel' })
    event.remove({ type: 'create:splashing', input: 'minecraft:red_sand' })

    const colors = [
        'white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
        'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'
    ]

    // Remove stained glass recipes
    colors.forEach(color => {
        event.remove({
            type: 'create:splashing',
            input: `minecraft:${color}_stained_glass`
        })
        event.remove({
            type: 'create:splashing',
            input: `minecraft:${color}_stained_glass_pane`
        })
        event.remove({
            type: 'create:splashing',
            input: `minecraft:${color}_wool`
        })
    })

    // Custom gravel washing
    event.recipes.create.splashing(
        [
            Item.of('minecraft:iron_ingot').withChance(0.05),
            Item.of('minecraft:iron_nugget').withChance(0.40),
            Item.of('minecraft:flint').withChance(0.25)
        ],
        'minecraft:gravel'
    )

    // Stained glass
    colors.forEach(color => {
        event.recipes.create.splashing(
            [
                Item.of('minecraft:glass').withChance(1),
                Item.of(`minecraft:${color}_dye`).withChance(0.1)
            ],
            `minecraft:${color}_stained_glass`
        )
    })

    // Stained glass panes
    colors.forEach(color => {
        event.recipes.create.splashing(
            [
                Item.of('minecraft:glass_pane').withChance(1),
                Item.of(`minecraft:${color}_dye`).withChance(0.05)
            ],
            `minecraft:${color}_stained_glass_pane`
        )
    })

    // colored wool
    colors.forEach(color => {
        event.recipes.create.splashing(
            [
                Item.of('minecraft:white_wool').withChance(1),
                Item.of(`minecraft:${color}_dye`).withChance(0.1)
            ],
            `minecraft:${color}_wool`
        )
    })

    // Red sand
    event.recipes.create.splashing(
        [
            Item.of('minecraft:gold_nugget', 3).withChance(0.125),
            Item.of('minecraft:dead_bush').withChance(0.2),
            Item.of('minecraft:gold_ingot', 2).withChance(0.05)
        ],
        'minecraft:red_sand'
    )
})


