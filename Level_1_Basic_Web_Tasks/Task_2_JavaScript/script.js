window.onload = function() {
    const hour = new Date().getHours();
    let message;

    if (hour < 12) message = "Good Morning!";
    else if (hour < 18) message = "Good Afternoon!";
    else message = "Good Evening!";

    alert(message + " Welcome to my JavaScript Tasks.");
};

const colorBtn = document.getElementById('colorBtn');
colorBtn.addEventListener('click', () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    colorBtn.style.backgroundColor = randomColor;
});

const addBtn = document.getElementById('addBtn');
addBtn.addEventListener('click', () => {
    const v1 = parseFloat(document.getElementById('num1').value) || 0;
    const v2 = parseFloat(document.getElementById('num2').value) || 0;
    document.getElementById('result').innerText = "Result: " + (v1 + v2);
});