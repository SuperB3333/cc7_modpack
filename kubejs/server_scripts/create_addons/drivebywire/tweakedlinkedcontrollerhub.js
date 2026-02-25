ServerEvents.recipes(event => {
    event.shaped(
        'drivebywire:tweaked_controller_hub', // Ergebnis
        [
            'AAA',
            'EBE',
            'CDC'
        ],
        {
            A: '',
            B: 'create_tweaked_controllers:tweaked_linked_controller',
            E: 'createaddition:iron_wire',
            C: 'create:brass_casing',
            D: 'drivebywire:controller_hub'
        }
    )
})