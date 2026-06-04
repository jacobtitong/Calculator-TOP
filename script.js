let number = "";

const calculator = document.querySelector("#calculator-container");
const allNumbers = calculator.querySelectorAll(".number");
const decimal = calculator.querySelector(".available");
const allOperators = calculator.querySelectorAll(".operator");

// Allows decimal button to be used once in a number
decimal.addEventListener('click', (e) => {
    if (!e.target.classList.contains('available')) {
        return;
    }

    number += e.target.textContent;
    console.log(number);
    e.target.classList.toggle('available');
})

// Forms the number before adding the operator
allNumbers.forEach(button => {
    button.addEventListener('click', (e) => {
        number += e.target.textContent;
        console.log(number);
    })
})

let operand1;
let operand2;
let operation;

allOperators.forEach(button => {
    button.addEventListener('click', (e) => {
        if (operand1 === undefined || operand1 === "") {
            operand1 = number;
            number = "";
        } else {
            operand2 = number;
            number = "";
            // Will only work when another operator is clicked
            operand1 = operate(Number(operand1), Number(operand2), operation);
        }
        operation = e.target.id;
    })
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
    console.log(result);
    return result;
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