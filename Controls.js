
var w = false;
var a = false;
var s = false;
var d = false;

var keys = {};

document.addEventListener("keydown", function(event)
{
    keys[event.key] = true;
});

document.addEventListener("keyup", function(event)
{
    keys[event.key] = false;
});
