
var canvas;
var context;
var timer;
var paddle;
var pearls = [];
var redPearls = [];
var score = 0;

canvas = document.getElementById("canvas");
context = canvas.getContext("2d");

// Create player box
paddle = new GameObject();

paddle.x = canvas.width / 2;
paddle.y = canvas.height - 40;
paddle.width = 100;
paddle.height = 20;
paddle.color = "black";

// Create cyan pearls
for(var i = 0; i < 10; i++)
{
    var pearl = new GameObject();

    pearl.x = Math.random() * (canvas.width - 25) + 12;
    pearl.y = Math.random() * -canvas.height;
    pearl.width = 25;
    pearl.height = 25;
    pearl.color = "cyan";
    pearl.vy = Math.random() * 3 + 2;

    pearls.push(pearl);
}

// Create red pearls
for(var i = 0; i < 3; i++)
{
    var redPearl = new GameObject();

    redPearl.x = Math.random() * (canvas.width - 25) + 12;
    redPearl.y = Math.random() * -canvas.height;
    redPearl.width = 25;
    redPearl.height = 25;
    redPearl.color = "red";
    redPearl.vy = Math.random() * 3 + 2;

    redPearls.push(redPearl);
}

// Move player left and right
function movePaddle()
{
    if(keys["ArrowLeft"] && paddle.x - paddle.width / 2 > 0)
    {
        paddle.x -= 7;
    }

    if(keys["ArrowRight"] && paddle.x + paddle.width / 2 < canvas.width)
    {
        paddle.x += 7;
    }
}

// Move cyan pearls
function movePearls()
{
    for(var i = 0; i < pearls.length; i++)
    {
        pearls[i].y += pearls[i].vy;

        if(pearls[i].y > canvas.height + 25)
        {
            pearls[i].x = Math.random() * (canvas.width - 25) + 12;
            pearls[i].y = -25;
            pearls[i].vy = Math.random() * 3 + 2;
        }

        if(paddle.hitTestObject(pearls[i]))
        {
            score++;

            pearls[i].x = Math.random() * (canvas.width - 25) + 12;
            pearls[i].y = -25;
            pearls[i].vy = Math.random() * 3 + 2;
        }
    }
}

// Move red pearls
function moveRedPearls()
{
    for(var i = 0; i < redPearls.length; i++)
    {
        redPearls[i].y += redPearls[i].vy;

        if(redPearls[i].y > canvas.height + 25)
        {
            redPearls[i].x = Math.random() * (canvas.width - 25) + 12;
            redPearls[i].y = -25;
            redPearls[i].vy = Math.random() * 3 + 2;
        }

        // Reload page if red pearl hits player
        if(paddle.hitTestObject(redPearls[i]))
        {
            location.reload();
            return;
        }
    }
}

// Main animation
function animate()
{
    context.clearRect(0, 0, canvas.width, canvas.height);

    movePaddle();
    movePearls();
    moveRedPearls();

    // Draw player
    paddle.drawRect();

    // Draw cyan pearls
    for(var i = 0; i < pearls.length; i++)
    {
        pearls[i].drawCircle();
    }

    // Draw red pearls
    for(var i = 0; i < redPearls.length; i++)
    {
        redPearls[i].drawCircle();
    }

    // Draw score
    context.fillStyle = "black";
    context.font = "20px Arial";
    context.fillText("Score: " + score, 20, 30);

    requestAnimationFrame(animate);
}

animate();
