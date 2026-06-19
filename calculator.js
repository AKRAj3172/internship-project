const currentDisplay = document.getElementById("current");
const historyDisplay = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");

let displayValue = "0";
let previousValue = null;
let operator = null;
let waitingForNext = false;
let history = "";
let isError = false;

const MAX_LENGTH = 15;

function updateDisplay() {
  currentDisplay.textContent = displayValue;
  historyDisplay.textContent = history;

  if (displayValue.length > 10) {
    currentDisplay.classList.add("long");
  } else {
    currentDisplay.classList.remove("long");
  }
}

function resetCalculator() {
  displayValue = "0";
  previousValue = null;
  operator = null;
  waitingForNext = false;
  history = "";
  isError = false;

  updateDisplay();
}

function showError(message) {
  displayValue = message;
  isError = true;

  previousValue = null;
  operator = null;
  waitingForNext = true;

  updateDisplay();
}

function inputNumber(number) {
  if (isError) {
    resetCalculator();
  }

  if (waitingForNext) {
    displayValue = number;
    waitingForNext = false;
  } else if (displayValue === "0") {
    displayValue = number;
  } else if (displayValue.length < MAX_LENGTH) {
    displayValue += number;
  }

  updateDisplay();
}

function inputDecimal() {
  if (isError) {
    resetCalculator();
  }

  if (waitingForNext) {
    displayValue = "0.";
    waitingForNext = false;
  } else if (!displayValue.includes(".")) {
    displayValue += ".";
  }

  updateDisplay();
}

function deleteDigit() {
  if (isError) {
    resetCalculator();
    return;
  }

  if (waitingForNext) return;

  displayValue =
    displayValue.length > 1
      ? displayValue.slice(0, -1)
      : "0";

  updateDisplay();
}

function calculate(first, second, selectedOperator) {

  if (selectedOperator === "÷" && second === 0) {
    showError("Cannot divide by 0");
    return null;
  }

  let result;

  if (selectedOperator === "+") {
    result = first + second;
  } else if (selectedOperator === "−") {
    result = first - second;
  } else if (selectedOperator === "×") {
    result = first * second;
  } else if (selectedOperator === "÷") {
    result = first / second;
  }

  return Math.round((result + Number.EPSILON) * 10000000000) / 10000000000;
}

function chooseOperator(nextOperator) {

  if (isError) return;

  const inputValue = parseFloat(displayValue);

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (!waitingForNext) {

    const result = calculate(previousValue, inputValue, operator);

    if (result === null) return;

    displayValue = String(result);
    previousValue = result;
  }

  operator = nextOperator;
  waitingForNext = true;

  history = `${previousValue} ${operator}`;

  updateDisplay();
}

function calculateResult() {

  if (operator === null || previousValue === null || isError) {
    return;
  }

  const currentValue = parseFloat(displayValue);

  history = `${previousValue} ${operator} ${currentValue} =`;

  const result = calculate(previousValue, currentValue, operator);

  if (result === null) return;

  displayValue = String(result);

  previousValue = null;
  operator = null;
  waitingForNext = true;

  updateDisplay();
}

buttons.forEach((button) => {

  button.addEventListener("click", () => {

    const action = button.dataset.action;

    if (action === "number") {
      inputNumber(button.dataset.value);
    }

    else if (action === "decimal") {
      inputDecimal();
    }

    else if (action === "operator") {
      chooseOperator(button.dataset.operator);
    }

    else if (action === "equals") {
      calculateResult();
    }

    else if (action === "delete") {
      deleteDigit();
    }

    else if (action === "clear") {
      resetCalculator();
    }
  });
});

window.addEventListener("keydown", (event) => {

  const key = event.key;

  if (key >= "0" && key <= "9") {
    inputNumber(key);
  }

  else if (key === ".") {
    inputDecimal();
  }

  else if (key === "+") {
    chooseOperator("+");
  }

  else if (key === "-") {
    chooseOperator("−");
  }

  else if (key === "*") {
    chooseOperator("×");
  }

  else if (key === "/") {
    event.preventDefault();
    chooseOperator("÷");
  }

  else if (key === "=" || key === "Enter") {
    event.preventDefault();
    calculateResult();
  }

  else if (key === "Backspace") {
    deleteDigit();
  }

  else if (key === "Escape") {
    resetCalculator();
  }
});

updateDisplay();