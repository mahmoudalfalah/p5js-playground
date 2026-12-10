function setup() {
    createCanvas(600, 600);
    drawNewScreen();
}

function draw() {
    noStroke();
    if (mouseIsPressed) {
        fill(0, 255, 255);
        circle(mouseX, mouseY, 20);
        fill(255, 0, 255);
        circle(width - mouseX, mouseY, 20);
    }
}

function drawNewScreen() {
    background(20);
    drawYAxis();
}

function drawYAxis() {
    stroke(80);
    strokeWeight(5);
    line(width/2, 0, width/2, height);
}

function keyPressed() {
    if (key === 'c') {
        drawNewScreen();
    }
}