type Operation = "add" | "subtract";

interface History {
    operation: Operation;
    a: number;
    b: number;
    result: number;
}

const history: History[] = [];

function add(a: number, b: number): number {
  const result = a + b;
  history.push({ operation: "add", a, b, result });
  return result;
}

function subtract(a: number, b: number): number {
  const result = a - b;
  history.push({ operation: "subtract", a, b, result });
  return result;
}

function getHistory(): History[] {
  return history;
}

console.log(add(1, 2));
console.log(subtract(1, 2));
console.log(getHistory());