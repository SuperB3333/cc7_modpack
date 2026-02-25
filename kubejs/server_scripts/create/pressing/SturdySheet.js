ServerEvents.recipes(event => {
    event.remove({
        output: 'create:sturdy_sheet' })

    event.recipes.create.pressing('create:sturdy_sheet', 'create:powdered_obsidian')
})
