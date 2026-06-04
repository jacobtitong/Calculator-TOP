let number = "";

const calculator = document.querySelector("#calculator-container");
const allNumbers = calculator.querySelectorAll(".number");
const decimal = calculator.querySelector(".available");

decimal.addEventListener('click', (e) => {
    if (!e.target.classList.contains('available')) {
        return;
    }

    number += e.target.textContent;
    console.log(number);
    e.target.classList.toggle('available');
})


allNumbers.forEach(button => {
    button.addEventListener('click', (e) => {
        number += e.target.textContent;
        console.log(number);
    })
})

let operand1;
let operand2;


function operate(num1, num2, operation) {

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