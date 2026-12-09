const puckSize = 20
const puckStickForce = 200
const puckPhysics = { restitution: 0.9, friction: 0.05, mass: 0.3, frictionAir: 0.004, inertia: Infinity }
let puck;
let goalSize;

let p2Score = 0
let p1Score = 0
let isDribbling = false

class Puck {
    constructor() {
        goalSize = height / 6.5
        this.pos = { x: centre.x, y: centre.y }

        this.body = Matter.Bodies.circle(this.pos.x, this.pos.y, puckSize / 2, puckPhysics)
        Composite.add(engine.world, this.body)

        Matter.Events.on(engine, 'collisionStart', (event) => {
            if (currentMode == 'Play') {
                for (let pair of event.pairs) {
                    if (pair.bodyA == this.body || pair.bodyB == this.body) {
                        let hitLeft = (pair.bodyA == leftSide || pair.bodyB == leftSide)
                        let hitRight = (pair.bodyA == rightSide || pair.bodyB == rightSide)
                        if (Math.abs(centre.y - this.pos.y) <= goalSize) {
                            if (hitLeft) {
                                p2Score++
                                goal('L')
                            }
                            if (hitRight) {
                                p1Score++
                                goal('R')
                            }
                        }
                    }
                }  
            }
            
        });

        puck = this

        goal()
    }

    draw() {
        this.pos = this.body.position


        if (isDribbling) {
            noStroke()
            fill(colours.boost)
            circle(this.pos.x, this.pos.y, puckSize * 1.2)
            this.body.restitution = 0.2
        } else {
            this.body.restitution = puckPhysics.restitution
        }

        noSmooth()
        image(images.puck, this.pos.x, this.pos.y, puckSize, puckSize)

        stroke(255)
        textSize(50)
        fill(colours.player1)
        text(`${p1Score}`, 30, 30)
        fill(colours.player2)
        text(`${p2Score}`, width - 30, 30)

        if (goalTimer > 0 && !gamePaused) {
            goalTimer -= deltaTime
            shadeScreen()
            textSize(100)
            text(Math.ceil(goalTimer / 1000), centre.x, centre.y)
        }

        if (goalTimerActive) {
            if (goalTimer <= 0) {
                goalTimerActive = false
                //console.log('last side',lastGoalSide)
                this.resetPos(lastGoalSide)
                for (let player of players) { player.resetPos() }

                restartGame()

            }
        } else {
            // decrease time if limit set
            if (gameTimer) {
                let mins = (gameTimer / 1000) / 60
                let secs = (gameTimer / 1000) % 60
                let s = ''; if (secs < 10) { s = 0 }
                fill(colours.text)
                text(`${Math.floor(mins)}:${s}${Math.floor(secs)}`, centre.x, 30)
                if (!gamePaused && currentMode=='Play') {
                    gameTimer -= deltaTime
                    if (gameTimer <= 0) {
                        endGame()
                    }
                }

            }
        }

        if (this.pos.x > width || this.pos.x < 0 || this.pos.y < 0 || this.pos.y > height) {
            console.log('outofbounds')
            this.resetPos()
        }

        // stick to players
        isDribbling = false
        for (let player of players) {
            player.hasBall = false
            let d = Math.max(playerSize, dist(this.pos.x, this.pos.y, player.pos.x, player.pos.y))
            if (d < playerSize * 3) {
                if (player.moveVec.anyDown) {
                    let vec = Matter.Vector.div(Matter.Vector.normalise(Matter.Vector.sub(player.targetPos, this.pos)), d * puckStickForce)
                    Matter.Body.applyForce(this.body, this.pos, vec)
                }

                if (d < playerSize * 1.5) {
                    if (player.moveVec.anyDown) {
                        player.hasBall = true
                    }
                    isDribbling = true
                }


                if (d < playerSize * 1.2 && keyIsDown(32)) {
                    Matter.Body.setSpeed(this.body, 0)
                }

            }
        }
    }

    resetPos(side) {

        //Matter.Body.setVelocity(this.body, {x:0,y:0})
        //Matter.Body.setAngularVelocity(this.body, 0)
        Matter.Body.setStatic(this.body, true)

        Matter.Body.setPosition(this.body, { x: centre.x, y: centre.y })

        Matter.Body.setStatic(this.body, false)

        if (side) {
            let x = 0;
            if (side == 'L') {
                x = -4
            }
            if (side == 'R') {
                x = 4
            }

            Matter.Body.setVelocity(this.body, { x: x, y: 0 })
            //console.log(side,x)

        }
    }


}

let goalTimer = 0
const GOALTIME = 3000
let lastGoalSide;

function goal(side) {
    if (maxGoals) {
        if (p1Score >= maxGoals || p2Score >= maxGoals) {
            endGame()
            return  
        }
    }

    lastGoalSide = side
    goalTimer = GOALTIME
    goalTimerActive = true

    if(side){haltGameForGoal()}
}

function haltGameForGoal() {
    puck.body.frictionAir = 0.5
}

function restartGame() {
    puck.body.frictionAir = 0.004
}
