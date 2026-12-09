let images = {}

let playerColours = ['red', 'blue', 'green', 'yellow', 'white']

async function loadImages() {
    images.rink = await loadImage('/assets/sport/rink.png')
    images.puck = await loadImage('/assets/sport/PNG/Equipment/ball_puck.png')
    images.characters = []
    for (let col of playerColours) {
        images.characters[col] = await loadImage(`/assets/sport/characters/${col}.png`)
    }
}