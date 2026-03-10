function press(value)
{
var display=document.getElementById("display");
display.value = display.value + value;
}

function clearDisplay()
{
document.getElementById("display").value="";
}

function calculate()
{
var display=document.getElementById("display");

try
{
display.value = eval(display.value);
}
catch
{
alert("Invalid Expression");
display.value="";
}

}
