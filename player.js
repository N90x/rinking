let players = []
const playerSize = 40
const playerSpeed = 0.0007
const playerSpeed2 = 8
const playerMaxSpeed = 7
const boostCooldown = 2000
const playerBoost = 5
const playerShootForce = 10

let playerPhysics = { frictionAir: 0.03, mass: 0.9, friction: 1 }


class Player {
    constructor(side) {
        this.pos = { y: centre.y }
        this.side = side
        if (side == 'L') {
            this.pos.x = 50
            this.boostKey = SHIFT//16
            this.colour = colours.player1
            this.img = images.characters['blue']
        } else {
            this.pos.x = width - 50
            this.boostKey = 13//ENTER//13
            this.colour = colours.player2
            this.img = images.characters['red']
        }

        this.angle = 0
        
        this.boostCooldown = 2000
        this.startPos = { x: this.pos.x, y: this.pos.y }
        this.body = Matter.Bodies.circle(this.pos.x, this.pos.y, playerSize / 2, playerPhysics)
        Composite.add(engine.world, this.body)

        players.push(this)
    }

    draw() {
        this.pos = this.body.position
        this.moveVec = getMovementKeys(this.side)
        this.targetPos = Matter.Vector.add(this.pos, Matter.Vector.mult(this.moveVec,25))
        
        this.angle = Matter.Vector.angle(this.pos, puck.pos)
        
        
        push()
        translate(this.pos.x, this.pos.y)
        rotate(this.angle)

        noStroke()
        fill(0,0,0,60)
        ellipse(0,0,playerSize, playerSize)

        noSmooth()
        image(this.img, 0,0, this.img.width*1.5, this.img.height*1.5)
        pop()

        // debug
        //fill(0)
        //circle(this.targetPos.x, this.targetPos.y, 10)

        // do movememnt

        if (this.moveVec.anyDown && goalTimer <= 0) {
            //this.angle = Matter.Vector.angle(this.pos, Matter.Vector.add(this.pos, this.moveVec))
            // get movement direction for boost and drawing

            // do boost
            if (this.boostCooldown <= 0 && keyIsDown(this.boostKey)) {

                // start cooldown
                this.boostCooldown += boostCooldown

                if (this.hasBall) { // shoot
                    // multiply direction by boost amount and add it to velocity
                    let velocity = Matter.Vector.add(
                        this.body.velocity, // testing changing this from puck to player
                        Matter.Vector.mult(this.moveVec, playerShootForce)
                    )

                    Matter.Body.setVelocity(puck.body, velocity)
                } else { // boost

                    // multiply direction by boost amount and add it to velocity
                    let velocity = Matter.Vector.add(
                        this.body.velocity,
                        Matter.Vector.mult(this.moveVec, playerBoost)
                    )

                    Matter.Body.setVelocity(this.body, velocity)
                }

                
            }

            // do movement force
            let force = Matter.Vector.mult(this.moveVec, playerSpeed)
            Matter.Body.applyForce(this.body, this.pos, force)

        } else { // look at puck when not moving
            //this.angle = Matter.Vector.angle(this.pos, puck.pos)
        }

        // boost logic
        if (this.boostCooldown > 0 && goalTimer<=0) {
            this.boostCooldown -= deltaTime
            fill(colours.boostLight)
        } else {
            fill(colours.boost)
        }



        // draw boost bar
        push()
        rectMode(CORNER)
        const boostBarW = 40
        
        noStroke()
        let filled = ((boostCooldown - this.boostCooldown) / boostCooldown) * boostBarW
        rect(this.pos.x-playerSize/2, this.pos.y + playerSize*0.7, filled, 3)
        pop()

    }

    resetPos() {
        Matter.Body.setVelocity(this.body, { x: 0, y: 0 })
        Matter.Body.setPosition(this.body, this.startPos)
    }
}

function getMovementKeys(side) {
    let up, down, left, right;
    if (side == 'L') {
        up = 87; down = 83; left = 65; right = 68;
    } else {
        up = 38; down = 40; left = 37; right = 39;
    }
    let vec = { x: 0, y: 0 }
    if (keyIsDown(up)) { vec.y-- }
    if (keyIsDown(down)) { vec.y++ }
    if (keyIsDown(left)) { vec.x-- }
    if (keyIsDown(right)) { vec.x++ }
    vec = Matter.Vector.normalise(vec)
    vec.anyDown = (vec.x != 0 || vec.y != 0)
    return vec
}