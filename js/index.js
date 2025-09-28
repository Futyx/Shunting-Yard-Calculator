const displayElement = document.getElementById("display");
const buttons = document.querySelectorAll(".calc-button:not([data-value='('])");
const deleteBtn = document.getElementById("deleteBtn");
const parenButtonDiv = document.getElementById("parenBtn");
const equalsButton = document.getElementById("equals");

let currentExpression = "0";
let openParensCount = 0;

const precedence = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
};

document
  .querySelector('[data-value="("]')
  .addEventListener("click", handleParenthesis);

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    const value = button.getAttribute("data-value");
    updateDisplay(value);
  });
});

function updateDisplay(newValue) {
  if (currentExpression === "0" && newValue !== ".") {
    currentExpression = newValue;
  } else {
    currentExpression += newValue;
  }
  displayElement.textContent = currentExpression;
}

function erase() {
  currentExpression = "0";
  displayElement.textContent = "0";
  openParensCount = 0;
  parenButtonDiv.querySelector("button").textContent = "()";
}

deleteBtn.addEventListener("click", erase);
equalsButton.addEventListener("click", calculateResult);

function handleParenthesis() {
  const parenButton = document.querySelector('[data-value="("]');
  let charToAdd = "";

  if (openParensCount > 0) {
    charToAdd = ")";
    openParensCount--;
  } else {
    charToAdd = "(";
    openParensCount++;
  }
  updateDisplay(charToAdd);

  parenButton.querySelector("button").textContent =
    openParensCount === 0 ? "()" : ")";
}

// function calculateResult() {
//   const expression = displayElement.textContent;
//   let result;
//   try {
//     result = eval(expression);

//     displayElement.textContent = result;
//   } catch (e) {
//     displayElement.textContent = "Error";
//   }
//   console.log(expression);
// }
// equalsButton.addEventListener("click", calculateResult);

function tokenize(expression) {
  const cleanExpression = expression.replace(/\s/g, "");
  const tokens = cleanExpression.match(/(\d+(\.\d+)?|[+\-*/()]| )/g);

  if (!tokens) {
    return [];
  }
  return tokens
    .map((token) => {
      if (!isNaN(parseFloat(token)) && isFinite(token)) {
        return parseFloat(token);
      }

      return token;
    })

    .filter((token) => token !== "");
}

function shuntingYard(tokens) {
  const outputQueue = [];
  const operatorStack = [];

  for (const token of tokens) {
    if (typeof token === "number") {
      outputQueue.push(token);
    } else if (precedence[token]) {
      while (
        operatorStack.length > 0 &&
        operatorStack[operatorStack.length - 1] !== "(" &&
        precedence[operatorStack[operatorStack.length - 1]] >= precedence[token]
      ) {
        outputQueue.push(operatorStack.pop());
      }
      operatorStack.push(token);
    } else if (token === "(") {
      operatorStack.push(token);
    } else if (token === ")") {
      while (
        operatorStack.length > 0 &&
        operatorStack[operatorStack.length - 1] !== "("
      ) {
        outputQueue.push(operatorStack.pop());
      }
      if (
        operatorStack.length > 0 &&
        operatorStack[operatorStack.length - 1] === "("
      ) {
        operatorStack.pop();
      } else {
        displayElement.textContent = "Error: Paren Mismatch";
        return [];
      }
    }
  }

  while (operatorStack.length > 0) {
    if (operatorStack[operatorStack.length - 1] === "(") {
      displayElement.textContent = "Error: Paren Mismatch";
      return [];
    }
    outputQueue.push(operatorStack.pop());
  }

  return outputQueue;
}
function solveRPN(rpnTokens) {
  const stack = [];

  for (const token of rpnTokens) {
    if (typeof token === "number") {
      stack.push(token);
    } else {
      if (stack.length < 2) {
        return "Error";
      }
      const num2 = stack.pop();
      const num1 = stack.pop();
      let result;

      switch (token) {
        case "+":
          result = num1 + num2;
          break;
        case "-":
          result = num1 - num2;
          break;
        case "*":
          result = num1 * num2;
          break;
        case "/":
          if (num2 === 0) return "Error: Divide by 0";
          result = num1 / num2;
          break;
        default:
          return "Error: Invalid Operator";
      }
      stack.push(result);
    }
  }

  if (stack.length !== 1) return "Error";
  return stack.pop();
}
function calculateResult() {
  const tokens = tokenize(currentExpression);
  if (!tokens || tokens.length === 0) return;

  const rpnTokens = shuntingYard(tokens);
  if (!rpnTokens || rpnTokens.length === 0) return;

  const result = solveRPN(rpnTokens);

  if (typeof result === "string" && result.startsWith("Error")) {
    displayElement.textContent = result;
    currentExpression = "0";
  } else {
    currentExpression = String(result);
    displayElement.textContent = currentExpression;
  }
}
