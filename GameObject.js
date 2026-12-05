
function GameObject(obj)
{
    this.x = 0;
    this.y = 0;
    this.width = 50;
    this.height = 50;
    this.color = "black";
    this.vx = 0;
    this.vy = 0;

    if(obj !== undefined)
    {
        for(var value in obj)
        {
            if(this[value] !== undefined)
            {
                this[value] = obj[value];
            }
        }
    }

    this.canJump = false;
    this.jumpHeight = -25;

    this.drawCircle = function()
    {
        context.save();

        context.fillStyle = this.color;
        context.beginPath();
        context.arc(this.x, this.y, this.width / 2, 0, Math.PI * 2);
        context.closePath();
        context.fill();

        context.restore();
    }

    this.drawRect = function()
    {
        context.save();

        context.fillStyle = this.color;
        context.fillRect(
            this.x - this.width / 2,
            this.y - this.height / 2,
            this.width,
            this.height
        );

        context.restore();
    }

    this.move = function()
    {
        this.x += this.vx;
        this.y += this.vy;
    }

    this.left = function()
    {
        return {x:this.x - this.width / 2, y:this.y};
    }

    this.right = function()
    {
        return {x:this.x + this.width / 2, y:this.y};
    }

    this.top = function()
    {
        return {x:this.x, y:this.y - this.height / 2};
    }

    this.bottom = function()
    {
        return {x:this.x, y:this.y + this.height / 2};
    }

    this.hitTestObject = function(obj)
    {
        if(this.left().x <= obj.right().x &&
           this.right().x >= obj.left().x &&
           this.top().y <= obj.bottom().y &&
           this.bottom().y >= obj.top().y)
        {
            return true;
        }

        return false;
    }

    this.hitTestPoint = function(obj)
    {
        if(obj.x >= this.left().x &&
           obj.x <= this.right().x &&
           obj.y >= this.top().y &&
           obj.y <= this.bottom().y)
        {
            return true;
        }

        return false;
    }

    this.radius = function(newRadius)
    {
        if(newRadius == undefined)
        {
            return this.width / 2;
        }
        else
        {
            return newRadius;
        }
    }

    this.drawDebug = function()
    {
        var size = 5;

        context.save();

        context.fillStyle = "black";

        context.fillRect(this.left().x - size / 2, this.left().y - size / 2, size, size);
        context.fillRect(this.right().x - size / 2, this.right().y - size / 2, size, size);
        context.fillRect(this.top().x - size / 2, this.top().y - size / 2, size, size);
        context.fillRect(this.bottom().x - size / 2, this.bottom().y - size / 2, size, size);
        context.fillRect(this.x - size / 2, this.y - size / 2, size, size);

        context.restore();
    }
}
