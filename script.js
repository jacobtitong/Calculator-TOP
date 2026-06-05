let number = "";
let mainDisplay = "";
let operand1 = "";
let operand2 = "";
let operation = "";
let isFinalResult = false;

const calculator = document.querySelector("#calculator-container");
const allNumbers = calculator.querySelectorAll(".number");
const decimal = calculator.querySelector("#decimal");
const allOperators = calculator.querySelectorAll(".operator");
const equalButton = calculator.querySelector("#equal-button");
const primaryDisplay = calculator.querySelector("#primary-display");
const secondaryDisplay = calculator.querySelector("#secondary-display");
const deleteButton = calculator.querySelector("#delete-button");
const clearButton = calculator.querySelector("#clear-button");


// Allows decimal button to be used once in a number
decimal.addEventListener('click', (e) => {
    // Prevents clicking decimal button if no number has been typed yet
    if (number === "") {
        return;
    }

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
        // Resets the calculator when final result is given and there are no operations given by the user yet
        if (isFinalResult && operation === "") {
            number = "";
            mainDisplay = "";
            isFinalResult = false;
        }

        number += e.target.textContent;
        mainDisplay += e.target.textContent;
        primaryDisplay.textContent = mainDisplay;
        if (operand1 !== "") {
            secondaryDisplay.textContent = operate(Number(operand1), Number(number), operation);
        }
    })
})

allOperators.forEach(button => {
    button.addEventListener('click', (e) => {
        // Prevents clicking an operator if no numbers have been typed
        if (operand1 === "" && number === "") {
            return;
        }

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
        decimal.classList.add('available');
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

    decimal.classList.add('available');

    // Clears everything after hitting the equal button and getting the final result
    operand1 = "";
    operand2 = "";
    operation = "";
    secondaryDisplay.textContent = "...";
    number = mainDisplay;
    isFinalResult = true;
})

deleteButton.addEventListener('click', (e) => {
    if (mainDisplay === "") return;

    const lastChar = mainDisplay.slice(-1);

    // If user deletes decimal point, make it usable again
    if (lastChar === ".") {
        decimal.classList.add('available');
    }

    // If user is currently typing a number (first or second operand)
    if (number !== "") {
        number = number.slice(0, -1);
        mainDisplay = mainDisplay.slice(0, -1);
        primaryDisplay.textContent = mainDisplay || "..."; // Returns mainDisplay, otherwise "..." if the whole number is cleared after deleting

        // Update live secondary preview after deleting a digit of operand2
        if (operand1 !== "" && operation !== "") {
            // If number becomes empty after delete, clear preview
            if (number === "") {
                secondaryDisplay.textContent = "...";
            } else {
                secondaryDisplay.textContent = operate(Number(operand1), Number(number), operation);
            }
        }
    }
    // Otherwise, if the last character is an operator (+, -, etc.)
    else if (operand1 !== "" && operation !== "") {
        mainDisplay = mainDisplay.slice(0, -1);
        primaryDisplay.textContent = mainDisplay;

        // Move operand1 back into number so the user can edit the first number again
        number = operand1.toString();
        operand1 = "";
        operation = "";

        // Check if the restored first number already contains a decimal
        if (number.includes(".")) {
            decimal.classList.remove('available');
        } else {
            decimal.classList.add('available');
        }
    }
})

clearButton.addEventListener('click', (e) => {
    operand1 = "";
    operand2 = "";
    operation = "";
    number = "";
    mainDisplay = "";

    primaryDisplay.textContent = "...";
    secondaryDisplay.textContent = "...";

    // Forces the decimal to be available
    decimal.classList.add('available');
})

function operate(num1, num2, operation) {
    let result;
    switch (operation) {
        case 'division-button':
            if (num2 === 0) {
                return "Error";
            }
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