ServerEvents.recipes(event => {
    event.remove({ output: 'createendertransmission:fluid_transmitter' })
    event.recipes.create.sequenced_assembly(
        [
            Item.of('createendertransmission:fluid_transmitter').withChance(1.0)
        ],
        'create:fluid_tank', // Start-Item
        [
            // Schritt 1: Deploy Diamond
            event.recipes.create.deploying('create:shaft', ['create:shaft', 'minecraft:netherite_block']),

            // Schritt 2: Deploy Netherite Block
            event.recipes.create.deploying('create:shaft', ['create:shaft', 'minecraft:diamond']),

            // Schritt 3: Fill mat 25mb Hyper Experience
            event.recipes.create.filling('create:shaft', ['create:shaft', Fluid.of('create_enchantment_industry:hyper_experience', 25)])
        ]
    )
        .transitionalItem('minecraft:netherite_block')
        .loops(1)
})