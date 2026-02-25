ServerEvents.recipes(event => {
    event.shaped(
        'drivebywire:wire',
        [
            'A  ',
            ' B ',
            '  D'
        ],
        {
            A: 'minecraft:iron_ingot',
            B: 'minecraft:string',
            D: 'minecraft:iron_ingot'
        }
    )
})

ItemEvents.rightClicked(event => {
    if (event.item.id === 'drivebywire:wire') {
        if (!event.player.isCreative()) {
            // Checks if the wire already has data (connection in progress)
            event.item.count--
        }
    }
})