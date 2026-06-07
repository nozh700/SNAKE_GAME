const canvas = document.getElementById("game");


const ctx = canvas.getContext("2d");

const box = 20;

const snake = [
    { x: 200, y: 200 }
];

let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
};

let score = 0;
let direction = "RIGHT";

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    switch (event.key) 
    {
        case "ArrowUp":
            direction = "UP";
        break;
        case "ArrowDown":
            direction = "DOWN";
        break;
        case "ArrowLeft": 
            direction = "LEFT";
        break;
        case "ArrowRight":
            direction = "RIGHT";
        break;
    }
}

function collision(head, body) {
    for (let i = 0; i < body.length; i++) {
        if (head.x === body[i].x && head.y === body[i].y) {
            return true;
        }
    }
    return false;
}

function draw() {

    // Clear Canvas
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "lime" : "green";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    // Draw Food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    // Move Snake
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;

    // Eat Food
    if (headX === food.x && headY === food.y) {

        score++;
        document.getElementById("score").innerText =
            "Score: " + score;

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

    } else {
        snake.pop();
    }

    const newHead = {
        x: headX,
        y: headY
    };

    // Wall Collision
    if (
        headX < 0 ||
        headY < 0 ||
        headX >= canvas.width ||
        headY >= canvas.height
    ) {
        clearInterval(game);
        alert("Game Over! Score: " + score);
        return;
    }

    // Self Collision
    if (collision(newHead, snake)) {
        clearInterval(game);
        alert("Game Over! Score:" + score);
        return;
    }

    snake.unshift(newHead);
}

const game = setInterval(draw, 150);