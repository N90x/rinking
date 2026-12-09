let gamePaused = false
let cachedVelocities;

function keyPressed() {
    if (key == "Escape" && currentMode=='Play') {
        gamePaused = !gamePaused
        let player1 = players[0]
        let player2 = players[1]
        if (gamePaused) {

            cachedVels = {
                p1: { x: player1.body.velocity.x, y: player1.body.velocity.y },
                p2: { x: player2.body.velocity.x, y: player2.body.velocity.y },
                puck: { x: puck.body.velocity.x, y: puck.body.velocity.y },
            }

            Matter.Body.setStatic(player1.body, true)
            Matter.Body.setStatic(player2.body, true)
            Matter.Body.setStatic(puck.body, true)
            console.log(cachedVels)

            openPauseMenu()

        } else {

            Matter.Body.setStatic(player1.body, false)
            Matter.Body.setStatic(player2.body, false)
            Matter.Body.setStatic(puck.body, false)

            Matter.Body.setVelocity(player1.body, cachedVels.p1)
            Matter.Body.setVelocity(player2.body, cachedVels.p2)
            Matter.Body.setVelocity(puck.body, cachedVels.puck)

            closePauseMenu()
        }
    }
}

let pauseW = 200
let pauseH = 550

function shadeScreen() {
    fill(0, 0, 0, 180)
    rect(centre.x, centre.y, width, height)
}

function drawPauseMenu(sss) {
    push()
    shadeScreen()
    fill(colours.bg)
    stroke(colours.text)
    strokeWeight(5)
    rect(centre.x, centre.y+50, pauseW, pauseH)

    fill(colours.text)
    stroke(255)
    strokeWeight(2)
    textSize(70)
    text(sss, centre.x, 60 + bob(0.01, 20))
}

// UI ELEMENTS

let uiElements = []
let uiPos;
let uiItemSize = 30

let gameTimer = false
let maxGoals = false

let newGameButton;

let names = {}

function loadPauseMenu() {
    uiPos = { x: centre.x, y: centre.y - pauseH * 0.35 }

    uiElt(createDiv, 'Player 1 Name')
    names.p1 = uiElt(createInput, 'Player 1')
    uiElt(createDiv, 'Player 2 Name')
    names.p2 = uiElt(createInput, 'Player 2')

    let p1ColSelect = uiElt(createSelect, 'Player 1 Colour')
    let p2ColSelect = uiElt(createSelect, 'Player 2 Colour')

    for (let col of playerColours) {
        p1ColSelect.option(col)
        p2ColSelect.option(col)
    }

    p1ColSelect.selected('blue')

    p1ColSelect.changed(function () {
        players[0].img = images.characters[p1ColSelect.selected()]
    })

    p2ColSelect.changed(function () {
        players[1].img = images.characters[p2ColSelect.selected()]
    })

    let setTimer = uiElt(createSelect, 'Time Limit')
    setTimer.option('No Time Limit')
    setTimer.option('1 minute')
    for (let i = 2; i <= 15; i++) {
        setTimer.option(`${i} minutes`)
    }
    setTimer.selected('5 minutes')

    let setGoals = uiElt(createSelect, 'Goal Limit')
    setGoals.option('No Goal Limit')
    setGoals.option('1 goal')
    for (let i = 2; i <= 15; i++) {
        setGoals.option(`${i} goals`)
    }
    setGoals.selected('5 goals')

    
    uiElt(createDiv, 'Ice Colour')
    let rinkColSelect = uiElt(createColorPicker, colours.rink)
    rinkColSelect.changed(function () {
        colours.rink = rinkColSelect.value()
    })

    uiElt(createDiv, 'Rink Line Colour')
    let lineColSelect = uiElt(createColorPicker, colours.rinkLines)
    lineColSelect.changed(function () {
        colours.rinkLines = lineColSelect.value()
    })

    let beginButton = uiElt(createButton, 'Start Game')
    beginButton.mousePressed(function () {
        if (currentMode=='Play') {
            //closePauseMenu()
            //endGame()
        } else {
            currentMode = 'Play'

            if (setTimer.selected() != 'No Time Limit') {

                let mins = Number(setTimer.selected().substring(0, 1))
                gameTimer = (mins * 60) * 1000

            }

            if (setGoals.selected() != 'No Goal Limit') {

                maxGoals = Number(setGoals.selected().substring(0, 1))
                console.log(`max goals: ${maxGoals}`)

            }

            closePauseMenu()
        }
        
    })


    newGameButton = createButton('New Game')
    newGameButton.style('color', colours.text)
    newGameButton.style('background-color', colours.bg)
    newGameButton.style('font-family', fontName)
    newGameButton.size(pauseW*0.8, pauseW/2)
    newGameButton.position(uiPos.x - 30, uiPos.y)
    newGameButton.hide()
    newGameButton.mousePressed(function(){
        newGameButton.hide()
        currentMode='Menu'
        openPauseMenu()
    })

}

function uiElt(createFn, label) {
    let e = createFn(label)
    e.style('font-family', fontName)
    e.style('color', colours.text)
    e.style('background-color', colours.bg)


    if (createFn == createSelect) {
        let d = createDiv(label)
        d.position(uiPos.x, uiPos.y + (uiItemSize * uiElements.length))
        d.center('horizontal' )
        uiElements.push(d)
        d.style('font-family', fontName)
        d.style('color', colours.text)
        d.hide()

    }
    
    e.position(uiPos.x, uiPos.y + (uiItemSize * uiElements.length))
    e.center('horizontal')
    
    uiElements.push(e)
    e.hide()
    return e
}

function openPauseMenu() {
    for (let elt of uiElements) { elt.show() }
}

function closePauseMenu() {
    for (let elt of uiElements) { elt.hide() }
}
