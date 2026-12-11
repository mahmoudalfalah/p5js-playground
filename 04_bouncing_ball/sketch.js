let isPaused = false;

let x = 300;
let y = 300;

let speedX = 4;
let speedY = 3;

let bgColor = {r: 0, g: 182, b: 93};

let diameter = 40;

function setup() {
    createCanvas(1000, 600);
}

function draw() {
    background(bgColor.r, bgColor.g, bgColor.b);
    if (!isPaused) {
        x += speedX;
        y += speedY;

        if (x + (diameter/2) > width || x - (diameter/2) < 0) {
            speedX *= -1;
            changeBackground();
        }

        if (y + (diameter/2) > height || y - (diameter/2) < 0) {
            speedY *= -1;
            changeBackground();
        }
    }

    fill(255 - bgColor.r, 255 - bgColor.g, 255 - bgColor.b);
    noStroke();
    circle(x, y, diameter);
}

function keyPressed() {
    if (key === ' ') {
        isPaused = !isPaused;
    }
}

function changeBackground() {
    bgColor = Object.fromEntries(
        Object.entries(bgColor).map(([key]) => [key, random(255)])
    );
}
