document.getElementById('calculate').addEventListener('click', function() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const op = document.getElementById('operation').value;
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        result = 'Enter valid numbers!';
    } else {
        // Troll logic: always wrong and absurd
        switch (op) {
            case '+':
                result = num1 + num2 + Math.floor(Math.random() * 10) + 1; // Always more
                break;
            case '-':
                result = num1 - num2 - Math.floor(Math.random() * 5) - 1; // Always less
                break;
            case '*':
                result = (num1 * num2) + Math.floor(Math.random() * 20) + 5; // Way off
                break;
            case '/':
                result = (num1 / num2) * (Math.random() * 3 + 0.5); // Messed up
                break;
        }
        result = Math.round(result * 100) / 100; // Round to 2 decimals
    }

    document.getElementById('result').textContent = 'Result: ' + result;
});