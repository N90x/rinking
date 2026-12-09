function mouseInBounds(x,y,w,h) {
  let inX = (mouseX>x) && (mouseX<x+w)
  let inY = (mouseY>y) && (mouseY<y+h)
  return (inX && inY)
}

function mouseInBoundsCentre(xx,yy,w,h) {
  let x = xx-w/2
  let y = yy-h/2
  let inX = (mouseX>x) && (mouseX<x+w)
  let inY = (mouseY>y) && (mouseY<y+h)
  return (inX && inY)
}

function mouseInBoundsCircle(x1,y1,r) {
    let x2 = mouseX; let y2 = mouseY;
    let dist = Math.hypot(x2 - x1, y2 - y1);
    return dist<r/2
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getRandomIntInRange(min, max) {
  let range = max-min
  return getRandomInt(range)+min
}

function new2DArray(rows, columns) {
  let arr = [];
  let value = 1;

  for (let i = 0; i < rows; i++) {
    arr[i] = [];
    for (let j = 0; j < columns; j++) {
      arr[i][j] = value++;
    }
  }

  return arr
  
}

function bob(rate, amp, phase) {
  let p = phase || 0
  return sin((frameCount+p)*rate)*amp
}