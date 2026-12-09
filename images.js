let images = {}

let playerColours = ['red', 'blue', 'green', 'yellow', 'white']

async function loadImages() {
    images.rink = await loadImage('rinkWhite.png')
    images.puck = await loadImage('ball_puck.png')
    images.characters = []
    for (let col of playerColours) {
        images.characters[col] = await loadImage(`characters/${col}.png`)
    }
}
