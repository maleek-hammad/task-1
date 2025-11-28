// A. Part 1: Coding Questions (7.5 Grade):

// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
"use strict";
let string = "123";
let num = +string + 7;
console.log({ num });
console.log("--------");

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
let input = 0;
if (input == false) {
  console.log("invalid");
}
console.log("--------");

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
for (let i = 0; i <= 10; i++) {
  if (i % 2 == 0) {
    continue;
  } else {
    console.log({ i });
  }
}
console.log("--------");

// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)

let arr4 = [1, 2, 3, 4, 5];
let evenNum4 = arr4.filter(function (ele) {
  if (ele % 2 == 0) {
    return ele;
  }
});
console.log({ evenNum4 });

console.log("--------");
// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
let arr51 = [1,2,3]
let arr52 = [4,5,6]
function mergeArr(arr11,arr22){
  return [...arr11, ...arr22];
}
console.log(mergeArr(arr51,arr52))



console.log("--------");

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday).
let numDay = 2;
switch (numDay) {
  case 1:
    console.log("sunday");
    break;
  case 2:
    console.log("monday");
    break;
  case 3:
    console.log("tuesday");
    break;
  case 4:
    console.log("wensday");
    break;
  case 5:
    console.log("thursday");
    break;
  case 6:
    console.log("friday");
    break;
  default:
    console.log("saturday");
}
console.log("--------");

// 7. Create an array of strings and return their lengths using map method (0.5 Grade)

let arr7 = ["a", "ab", "abc", "abcd"];
let lenOfStr = arr7.map(function (ele) {
  return ele.length;
});
console.log(lenOfStr);

console.log("--------");

// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)

function checkDivis(num) {
  if (num % 5 == 0 && num % 3 == 0) {
    console.log("Divisible by both");
  }
}
checkDivis(15);
console.log("--------");

// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)

let square = (n1) => {
  return n1 ** 2;
};
console.log(1);
console.log("--------");
// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)

function person(data = {}) {
  const { age, name } = data;
  return `'${name} is ${age} years old'`;
}
console.log(person({ name: "John", age: 25 }));
console.log("--------");

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
function sum(...numbers) {
  let init = 0;
  for (let num of numbers) {
    init += num;
  }
  return init;
}
console.log(sum(21, 26, 11));
console.log("--------");
// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message

// 13. Write a function to find the largest number in an array. (0.5 Grade)
let findArr = [1, 3, 7, 2, 4];
let largeNum = findArr.reduce((acc, cur) => {
  return acc > cur ? acc : cur;
});
console.log(largeNum);

console.log("--------");



//14. Write a function that takes an object and returns an array containing only its keys. 
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 }));
console.log("--------");


// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
function splitString(str) {
  return str.split(" ");
}
console.log(splitString("The quick brown fox"));

console.log("--------");





// B. Part 2: Essay Questions (2.5 Grade):
// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
// 

//2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
//    hoisting=> declare variable before code 
//     console.log(x)
//      var x = 10 
// js read that  
//        var x ; 
//        console.log(x)
//          x = 10     => that made undefined 
// TDZ => in let or const made error because the variable is existed but cannot usable


// 3. What are the main differences between == and ===? (0.5 Grade)
// == compare value  
//=== compare value and data type



// 5. What’s the difference between type conversion and coercion?
// type conversion => when i am convert the data type
let str5 = "123"
let num5 = +str5
// type coercion => when Java Script convert the data type 
console.log("20"+6)