ServerEvents.recipes(event => {

    event.shapeless(
        'create_interactive:interact_me ',
        [
            'create_interactive:interact_me_not',
        ]
    )
})