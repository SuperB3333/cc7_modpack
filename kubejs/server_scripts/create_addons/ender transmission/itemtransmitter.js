ServerEvents.recipes(event => {
    event.remove({ output: 'createendertransmission:item_transmitter' })
    event.recipes.create.sequenced_assembly(
        [
            Item.of('createendertransmission:item_transmitter').withChance(1.0)
        ],
        'create:item_vault', // Start-Item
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