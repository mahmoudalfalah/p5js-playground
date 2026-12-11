function setup() {
    createCanvas(500, 500);
    background(15);
}

function draw() {
    background(15);
    drawTether();
    drawMouseNode();
}

function drawMouseNode() {
    fill(233, 30, 90);
    noStroke();
    circle(mouseX, mouseY, 70);
}

function drawTether() {
    stroke(46, 125, 50);
    strokeWeight(6);
    line(width/2, height/2, mouseX, mouseY);
}