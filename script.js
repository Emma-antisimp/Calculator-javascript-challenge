// CALCULATOR CHALLENGE: Create a simple calculator.
/*
1. Create four functions: add(), subtract(), divide(), multiply ().
2. Call the correct fucntion when the user clicks on one of the buttons.
3. Perform the given calculation using num1 and num2.
4. Render the result of the calculation in the paragraph with id="sum-el"
   for instance, if the user clicks on the "plus button," you should render "sum: 10"
   (since 8+2=10) inside the paragraph with id="sum-el"
*/

// Solution:

let num1 = 8;
let num2 = 2;

document.getElementById("num1-el").textContent = num1;
document.getElementById("num2-el").textContent = num2;

let sumEl = document.getElementById("sum-el");

function add() {
   let result = num1 + num2
   sumEl.textContent = "Sum: " + result 
}

function subtract() {
   let result = num1 - num2
   sumEl.textContent = "Sum: " + result 
}

function divide() {
   let result = num1 / num2
   sumEl.textContent = "Sum: " + result 
}

function multiply() {
   let result = num1 * num2
   sumEl.textContent = "Sum: " + result 
}