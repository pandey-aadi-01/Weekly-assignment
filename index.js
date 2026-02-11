function sum(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function doArithmetic(a, b, fn) {
  return fn(a, b);
}
const ans1 = doArithmetic(5, 3, sum);
const ans2 = doArithmetic(2, 4, subtract);

console.log(ans1);
console.log(ans2);
