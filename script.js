function showFactorial() {
    const input = document.getElementById("numInput").value;
    const resultDisplay = document.getElementById("result");
    const num = parseInt(input);
    
    let factorial = 1;
    for (let i = 2; i <= num; i++) {
        factorial *= i;
    }

    resultDisplay.textContent = `Factorial of ${num} is ${factorial}`;
}
