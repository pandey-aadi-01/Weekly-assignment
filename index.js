// function sum(a, b) {
//   return a + b;
// }

// function subtract(a, b) {
//   return a - b;
// }

// function doArithmetic(a, b, fn) {
//   return fn(a, b);
// }
// const ans1 = doArithmetic(5, 3, sum);
// const ans2 = doArithmetic(2, 4, subtract);

// console.log(ans1);
// console.log(ans2);

// function sum(a, b) {
//   return a + b;
// }

// function multiply(a, b) {
//   return a * b;
// }

// function subtract(a, b) {
//   return a - b;
// }

// function divide(a, b) {
//   return a / b;
// }

// function doOperation(a, b, op) {
//   return op(a, b);
// }

// console.log(sum(1, 2));
// console.log(multiply(3, 4));
// console.log(subtract(5, 3));
// console.log(divide(10, 2));

function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function subtract(a, b) {
  return a - b;
}

function divide(a, b) {
  return a / b;
}

function doOperation(a, b, op) {
  return op(a, b);
}

console.log(doOperation(6, 9, sum));
console.log(doOperation(1, 8, multiply));
console.log(doOperation(2, 2, subtract));
console.log(doOperation(0, 3, divide));
