var originalstatement = document.getElementById("originalstatement")
var result = document.getElementById("clearoutput")

function alertName(){
    alert(`My Name is M. Aaman Butt`)
}

function alertNumber(){
    alert(`387328927638`)
}

function showVariable() {
  let variable = "x,y,z";
  originalstatement.value = variable
}

function showCamelCase() {
  let showCamelCase = "Examples of camelCase: let myVariableName"
  originalstatement.value = showCamelCase
}

function addNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))

  let sum = num1 + num2
  originalstatement.value = `Adding Two numbers`
  result.value = `${num1} + ${num2} = ${sum}`
}

function subtractNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))

  let difference = num1 - num2
  originalstatement.value = `Subtracting Two numbers`
  result.value = `${num1} - ${num2} = ${difference}`
}

function multiplyNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))

  let multiplication = num1 * num2
  originalstatement.value = `Multiplying Two numbers`
  result.value = `${num1} x ${num2} = ${multiplication}`
}

function divideNumbers() {
  let num1 = parseFloat(prompt("Please enter the first number:"))
  let num2 = parseFloat(prompt("Please enter the second number:"))

  let division = num1 / num2
  originalstatement.value = `Dividing Two numbers`
  result.value = `${num1} % ${num2} = ${division}`
}

function calculateNumbers(){
  originalstatement.value = `Calculating some Numbers: (95+5/2)*(100+32-10*55)`
  result.value = (95+5/2)*(100+32-10*55)
}


function clearStatement(){
  originalstatement.value = ``
}

function clearOutput(){
  result.value = ``
}