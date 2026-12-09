var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composite = Matter.Composite;
;

let leftSide, rightSide

function createBounds(thick) {
    let param = {isStatic: true}
    let top = Bodies.rectangle(width/2, -thick/2, width, thick, param)
    let bottom = Bodies.rectangle(width/2, height + thick/2, width, thick, param)
    leftSide = Bodies.rectangle(-thick/2, height/2, thick, height, param)
    rightSide = Bodies.rectangle(width+thick/2, height/2, thick, height, param)
    Composite.add(engine.world, [top,bottom,leftSide,rightSide])
}

function createFloor(thick, offset) {
    let _off = offset || 0
    let y = height-_off
    let bottom = Bodies.rectangle(width/2, y + thick/2, width, thick, {isStatic: true})
    Composite.add(engine.world, bottom)
}


function loadPhysics() {
    engine = Engine.create();

    engine.gravity.scale = 0

    // create runner
    var runner = Runner.create();

    // run the engine
    Runner.run(runner, engine);

    createBounds(100)
}
