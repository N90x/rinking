let cnv;
let centre;
const margin = 20
const baseDimensions = { w: 640, h: 360 }

let colours = {
  rink: '#ffffff',
  rinkLines: '#b83c3c',
  bg: '#7eb3ca',
  player1: '#4c6091',
  player2: '#a52b2b',
  boost: '#c15bd3',
  boostLight: '#c15bd376',
  text: '#252f3d',
  score: '#2e3238'
}

// SETUP

function preload() { loadImages() }
let scl;

let fontName = 'Gill Sans Nova'

function setup() {
  scl = Math.min((windowWidth - margin) / baseDimensions.w, (windowHeight - margin) / baseDimensions.h);
  cnv = createCanvas(baseDimensions.w * scl, baseDimensions.h * scl);
  cnv.position(windowWidth / 2 - width / 2, margin / 2, 'fixed');

  centre = { x: width / 2, y: height / 2 }

  loadPauseMenu()

  textSize(32)
  textWrap(WORD)
  textFont(fontName)
  textAlign(CENTER, CENTER)
  rectMode(CENTER)
  imageMode(CENTER)
  loadPhysics()

  new Puck()
  new Player('L')
  new Player('R')

  openPauseMenu()
}

function windowResized() {
  /*scl = Math.min((windowWidth - margin) / baseDimensions.w, (windowHeight - margin) / baseDimensions.h);
  resizeCanvas(baseDimensions.w * scl, baseDimensions.h * scl);
  cnv.position(windowWidth / 2 - width / 2, windowHeight / 2 - height / 2);
  centre = { x: width / 2, y: height / 2 }*/
}

// DRAW LOOP

let currentMode = 'Menu'

function draw() {
  
  //noSmooth()

  if (currentMode == 'Menu') {
    background(colours.bg);
    drawPauseMenu('A Rinking Game')
  } else {
    background(colours.rink);
    push()
    tint(colours.rinkLines)
    image(images.rink, centre.x, centre.y, width, height)
    pop()
    for (let player of players) {
      player.draw()
    }

    if (puck) {
      puck.draw()
    }

    if (currentMode == 'End') {
      drawPauseMenu(winner)
    } else {
      if (gamePaused) {
        drawPauseMenu('Paused')
      }
    }
  }
}

// endgame stuff

let winner;

function endGame() {
  currentMode = 'End'
  if (p1Score==p2Score) {
    winner='It\'s a Draw!'
  } else {
    if (p1Score>p2Score) {
      winner = `${names.p1.value()} wins!`
    } else {
      winner = `${names.p2.value()} wins!`
    }
  }
  newGameButton.show()
}
