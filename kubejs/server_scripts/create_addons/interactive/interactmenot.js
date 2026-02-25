ServerEvents.recipes(event => {

    event.shapeless(
        'create_interactive:interact_me_not ',
        [
              'create_interactive:interact_me',
        ]
    )
})