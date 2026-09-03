let currentOperand = "";
let previousOperand = "";
let operation = undefined;

const currentDisplay = document.getElementById("current-operand");
const previousDisplay = document.getElementById("previous-operand");


function appendNumber(number) {

    // Prevent multiple decimal points
    if (number === "." && currentOperand.includes(".")) {
        return;
    }

    currentOperand += number;

    updateDisplay();
}


function chooseOperation(selectedOperation) {

    if (currentOperand === "" && previousOperand === "") {
        return;
    }

    if (currentOperand === "" && previousOperand !== "") {
        operation = selectedOperation;
        updateDisplay();
        return;
    }

    if (previousOperand !== "") {
        calculate();
    }

    operation = selectedOperation;
    previousOperand = currentOperand;
    currentOperand = "";

    updateDisplay();
}


function calculate() {

    let result;

    const previous = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(previous) || isNaN(current)) {
        return;
    }

    switch (operation) {

        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "×":
            result = previous * current;
            break;

        case "÷":
            if (current === 0) {
                alert("Cannot divide by zero!");
                clearCalculator();
                return;
            }

            result = previous / current;
            break;

        default:
            return;
    }

    currentOperand = result;
    previousOperand = "";
    operation = undefined;

    updateDisplay();
}


function clearCalculator() {

    currentOperand = "";
    previousOperand = "";
    operation = undefined;

    updateDisplay();
}


function deleteNumber() {

    currentOperand = currentOperand.toString().slice(0, -1);

    updateDisplay();
}


function updateDisplay() {

    currentDisplay.innerText =
        currentOperand === "" ? "0" : currentOperand;

    if (operation != null) {

        previousDisplay.innerText =
            `${previousOperand} ${operation}`;

    } else {

        previousDisplay.innerText = "";
    }
}


/* Keyboard Support */

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "."
    ) {
        appendNumber(key);
    }

    else if (
        key === "+" ||
        key === "-" ||
        key === "*"
    ) {

        let operator = key;

        if (key === "*") {
            operator = "×";
        }

        chooseOperation(operator);
    }

    else if (key === "/") {
        event.preventDefault();
        chooseOperation("÷");
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape") {
        clearCalculator();
    }

});
