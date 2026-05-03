let form = document.getElementById("calc");

form.addEventListener("submit", function(event)
{
    event.preventDefault();

    let left = document.getElementById("left").value;
    let right = document.getElementById("right").value;
    let operator = document.getElementById("operator").value;

    if (left === "" || right === "" || left < 0 || right < 0 || isNaN(left) || isNaN(right))
    {
        alert("Error :(");
        return;
    }

    left = parseInt(left);
    right = parseInt(right);

    if ((operator === "/" || operator === "%") && right === 0)
    {
        alert("It’s over 9000!");
        console.log("It’s over 9000!");
        return;
    }

    let result;

    if (operator === "+")
        result = left + right;
    else if (operator === "-")
        result = left - right;
    else if (operator === "*")
        result = left * right;
    else if (operator === "/")
        result = left / right;
    else if (operator === "%")
        result = left % right;

    alert(result);
    console.log(result);
});

setInterval(function()
{
    alert("Please, use me...");
}, 30000);