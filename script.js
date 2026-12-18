// 1. Age to Days converter
function ageToDays(age) {
  return age * 365;
}
function convertAge() {
  let age = parseInt(document.getElementById("age").value);
  if (isNaN(age) || age < 0) {
    document.getElementById("ageResult").value = "Enter a valid age";
  } else {
    document.getElementById("ageResult").value = ageToDays(age) + " days";
  }
}

// 2. Hours to Seconds converter
function hoursToSeconds(hours) {
  return hours * 60 * 60;
}
function convertHours() {
  let hours = parseFloat(document.getElementById("hours").value);
  if (isNaN(hours) || hours < 0) {
    document.getElementById("hoursResult").value = "Enter the valid hours";
  } else {
    document.getElementById("hoursResult").value = hoursToSeconds(hours) + " seconds";
  }
}

// 3. Find the number next to a certain number
// Scenario 1: in an array
function nextInArray(arr, num) {
  let index = arr.indexOf(num);
  if (index === -1) {
    return "Number not found in array";
  } else if (index === arr.length - 1) {
    return "No number after it (it is the last element)";
  } else {
    return arr[index + 1];
  }
}
function findNextInArray() {
  let arr = document.getElementById("arrayInput").value.split(",").map(function (x) {
    return parseFloat(x.trim());
  });
  let num = parseFloat(document.getElementById("arrayNumber").value);
  document.getElementById("nextArrayResult").value = nextInArray(arr, num);
}

// Scenario 2: single value (integer or float)
function nextNumber(value) {
  if (Number.isInteger(value)) {
    return value + 1;
  } else {
    // Decimal number: add 0.1, e.g. 12.3 -> 12.4
    return (value + 0.1).toFixed(1);
  }
}
function findNextNumber() {
  let value = parseFloat(document.getElementById("singleValue").value);
  document.getElementById("nextNumberResult").value = nextNumber(value);
}

// 4. Capitalise first letter of name
function capitalise(name) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}
function capitaliseName() {
  let name = document.getElementById("nameInput").value;
  document.getElementById("nameResult").value = capitalise(name);
}

// 5. BMI calculator
function bmi(weight, height) {
  return weight / (height * height);
}
function calculateBMI() {
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);
  document.getElementById("bmiResult").value = bmi(weight, height).toFixed(2);
}

// 6. Random array, first and last element
function firstAndLast(arr) {
  return [arr[0], arr[arr.length - 1]];
}
function randomArray() {
  let arr = [];
  for (let i = 0; i < 10; i++) {
    arr.push(Math.floor(Math.random() * 100) + 1);
  }
  let result = firstAndLast(arr);
  document.getElementById("randomArrayResult").value = arr.join(", ");
  document.getElementById("firstElement").value = result[0];
  document.getElementById("lastElement").value = result[1];
}

// 7. Addition of two text boxes (event handling)
// When only the first text box has a value, Result shows NaN.
// After input in the second text box, the addition is shown.
function addNumbers() {
  let first = parseInt(document.getElementById("firstNumber").value);
  let second = parseInt(document.getElementById("secondNumber").value);
  document.getElementById("additionResult").value = first + second;
}
document.getElementById("firstNumber").addEventListener("input", addNumbers);
document.getElementById("secondNumber").addEventListener("input", addNumbers);


// Live results: result appears as soon as you type, no button / Enter needed
document.getElementById("age").addEventListener("input", convertAge);
document.getElementById("hours").addEventListener("input", convertHours);
document.getElementById("arrayInput").addEventListener("input", findNextInArray);
document.getElementById("arrayNumber").addEventListener("input", findNextInArray);
document.getElementById("singleValue").addEventListener("input", findNextNumber);
document.getElementById("nameInput").addEventListener("input", capitaliseName);
document.getElementById("weight").addEventListener("input", calculateBMI);
document.getElementById("height").addEventListener("input", calculateBMI);

// Dark mode: pull the lamp wire down to switch
let lamp = document.getElementById("lamp");
lamp.addEventListener("click", function () {
  lamp.classList.add("pulling");
  setTimeout(function () {
    document.documentElement.classList.toggle("dark");
    lamp.classList.remove("pulling");
  }, 250);
});
