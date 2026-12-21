let number = 0n;
const display = document.getElementById("number");

function changeNumber(amount) {
    number += amount;
    display.textContent = number.toString();
}

document.getElementById("minus").onclick = () => changeNumber(-1n);
document.getElementById("plus").onclick = () => changeNumber(1n);
