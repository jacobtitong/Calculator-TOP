let number = "";
let mainDisplay = "";

const calculator = document.querySelector("#calculator-container");
const allNumbers = calculator.querySelectorAll(".number");
const decimal = calculator.querySelector("#decimal");
const allOperators = calculator.querySelectorAll(".operator");
const equalButton = calculator.querySelector("#equal-button");
const primaryDisplay = calculator.querySelector("#primary-display");
const secondaryDisplay = calculator.querySelector("#secondary-display");

// Allows decimal button to be used once in a number
decimal.addEventListener('click', (e) => {
    if (!e.target.classList.contains('available')) {
        return;
    }

    number += e.target.textContent;
    mainDisplay += e.target.textContent;
    primaryDisplay.textContent = mainDisplay;
    e.target.classList.toggle('available');
})

// Forms the number before adding the operator
allNumbers.forEach(button => {
    button.addEventListener('click', (e) => {
        number += e.target.textContent;
        mainDisplay += e.target.textContent;
        primaryDisplay.textContent = mainDisplay;
        if (operand1 !== "") {
            secondaryDisplay.textContent = operate(Number(operand1), Number(number), operation);
        }
    })
})

let operand1 = "";
let operand2 = "";
let operation = "";

allOperators.forEach(button => {
    button.addEventListener('click', (e) => {
        if (operand1 === "") {
            operand1 = number;
            number = "";
            mainDisplay += e.target.textContent;
            primaryDisplay.textContent = mainDisplay;
        } else if (operand1 !== "") {
            operand2 = number;
            number = "";
            // Will only work when another operator is clicked
            operand1 = operate(Number(operand1), Number(operand2), operation);
            mainDisplay = operand1 + e.target.textContent;
            primaryDisplay.textContent = mainDisplay;
        }
        decimal.classList.toggle('available');
        operation = e.target.id;
    })
})

equalButton.addEventListener('click', (e) => {
    if (operand1 === "") {
        return;
    }

    operand2 = number;
    number = "";
    mainDisplay = operate(Number(operand1), Number(operand2), operation);
    primaryDisplay.textContent = mainDisplay;

    decimal.classList.toggle('available');

    // Clears everything after hitting the equal button and getting the final result
    operand1 = "";
    operand2 = "";
    operation = "";
    secondaryDisplay.textContent = "...";
    number = mainDisplay;
})




function operate(num1, num2, operation) {
    let result;
    switch (operation) {
        case 'division-button':
            result = division(num1, num2);
            break;
        case 'multiplication-button':
            result = multiplication(num1, num2);
            break;
        case 'subtraction-button':
            result = subtraction(num1, num2);
            break;
        case 'addition-button':
            result = addition(num1, num2);
            break;
    }
    return Number(result.toFixed(12));
}

function division(num1, num2) {
    return num1 / num2;
}

function multiplication(num1, num2) {
    return num1 * num2;
}

function subtraction(num1, num2) {
    return num1 - num2;
}

function addition(num1, num2) {
    return num1 + num2;
}