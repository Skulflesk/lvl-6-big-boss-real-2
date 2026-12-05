
var canvas;
var context;
var timer;
var paddle;
var pearls = [];
var score = 0;

canvas = document.getElementById("canvas");
context = canvas.getContext("2d");

// Player box
paddle = new GameObject();

paddle.x = canvas.width / 2;
paddle.y = canvas.height - 40;
paddle.width = 100;
paddle.height = 20;
paddle.color = "black";

// Create pearls
for(var i = 0; i < 10; i++)
{
    var pearl = new GameObject();

    pearl.x = Math.random() * canvas.width;
    pearl.y = Math.random() * -canvas.height;
    pearl.width = 25;
    pearl.height = 25;
    pearl.color = "cyan";
    pearl.vy = Math.random() * 3 + 2;

    pearls.push(pearl);
}

// Move paddle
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

// Move pearls
function movePearls()
{
    for(var i = 0; i < pearls.length; i++)
    {
        pearls[i].y += pearls[i].vy;

        if(pearls[i].y > canvas.height)
        {
            pearls[i].x = Math.random() * canvas.width;
            pearls[i].y = -25;
            pearls[i].vy = Math.random() * 3 + 2;
        }

        if(paddle.hitTestObject(pearls[i]))
        {
            score++;

            pearls[i].x = Math.random() * canvas.width;
            pearls[i].y = -25;
            pearls[i].vy = Math.random() * 3 + 2;
        }
    }
}

// Game animation
function animate()
{
    context.clearRect(0, 0, canvas.width, canvas.height);

    movePaddle();
    movePearls();

    paddle.drawRect();

    for(var i = 0; i < pearls.length; i++)
    {
        pearls[i].drawCircle();
    }

    context.fillStyle = "black";
    context.font = "20px Arial";
    context.fillText("Score: " + score, 20, 30);
}

timer = setInterval(animate, 1000 / 60);
