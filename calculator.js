// calculator.js
const history = [];

function add(a, b) {
  const result = a + b;
  history.push({ operation: "add", a, b, result });
  return result;
}

function subtract(a, b) {
  const result = a - b;
  history.push({ operation: "subtract", a, b, result });
  return result;
}

function getHistory() {
  return history;
}