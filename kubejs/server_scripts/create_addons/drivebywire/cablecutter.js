ServerEvents.recipes(event => {
    event.shaped(
        'drivebywire:wire_cutter', // Ergebnis
        [
            'ACC',
            'CBD',
            'CDC'
        ],
        {
            A: 'minecraft:shears',
            B: 'minecraft:iron_nugget,
            C: '',
            D: 'minecraft:blue_dye'
        }
    )
})