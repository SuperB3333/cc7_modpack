ServerEvents.recipes(event => {
    event.shaped(
        'drivebywire:controller_hub', // Ergebnis
        [
            'AAA',
            'ABA',
            'CDC'
        ],
        {
            A: '',
            B: 'create:linked_controller',
            C: 'createaddition:iron_wire',
            D: 'create:brass_casing'
        }
    )
})