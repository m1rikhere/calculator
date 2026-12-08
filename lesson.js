console.log("Hello, World!");

function inputNumber(number) {
    document.getElementById("display").value += number;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function inputDecimal() {
  let display = document.getElementById("display");
  let parts = display.value.split(/[+\-*/]/);
  let currentNumber = parts[parts.length - 1];
  if (!currentNumber.includes(".")) {
    display.value += ".";
  }
}

function inputOperator(op) {
    document.getElementById("display").value += op;
}

function calculate() {
    const display = document.getElementById("display");
    display.value = eval(display.value); }

    document.addEventListener("keydown", function (event) {
  let key = event.key;

  if (key >= "0" && key <= "9") {
    inputNumber(key);
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    inputOperator(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
  } else if (key === "Escape") {
    clearDisplay();
  }
});