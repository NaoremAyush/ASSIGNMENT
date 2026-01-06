
// A)	Predict the Output and write one line reason.
	console.log(typeof null);
// 	Output : Object
// 	Reason : This happens because of an old bug in JS.
console.log([] == false);
// Output : true
// Reason : Both of them becomes 0

console.log("5" + 2);
// 	Output : 52
// 	Reason : The + operator operates as a string concentation as “5” is a string.

console.log("5" - 2);
// 	Output: 3.
// 	Reason : 3 is now a number as – operator converts the string 3 into a number.

console.log(Boolean(""));
// 	Output : false.
// 	Reason :console.log(“5” – 2); Empty string is always a false value like null, nan and 0

console.log(Boolean("0"));
// 	Output : True.
// 	Reason : Non empty string is always a true value.

console.log( 0 === -0);
// 	Output : true.
// 	Reason : Both are same in JS.

console.log(NaN === NaN);
// 	Output : false.
// 	Reason : NaN is not equal to NaN.

console.log(Number("10px"));

// 	Output : NaN.
// 	Reason : The string ahs letters in it so it cannot be converted to a number.

console.log(1 + true + "2");

// 	Output : 22.
// 	Reason : true is converted to 1 so 1 + 1 = 2 and then 2 + "2" = "22"



// B. Fix the Code

const result = Number("100") + 20;
console.log(result); 

// output: 120
// 	Reason : Converting the string "100" to a number using Number() function before adding 20.

let a = 5;
let b = "10";
[a , b] = [b, a];
console.log(a, b);

// output: 10 5
// 	Reason : Using array destructuring to swap the values of a and b.

function isTruthy(value) {
return Boolean(value);
}
console.log(isTruthy("Hello"));

// output: true
// 	Reason : The function converts the input value to a boolean using Boolean() function.

function checkAge(age) {
console.log(age >= 18 ? "adult" : "minor");
}
checkAge(20);

// output: adult
// 	Reason : Using a ternary operator to check if age is 18 or older.   


// C. Minor Tasks


function sum(a, b) {
return a + b;
}

console.log(sum(5, 10)); 
// output: 15

function areaOfCircle(r) {
return Number((Math.PI * r * r).toFixed(2));
}
console.log(areaOfCircle(5));
// output: 78.54

function toUpperCaseFirst(str) {
return str.charAt(0).toUpperCase() + str.slice(1);
}
console.log(toUpperCaseFirst("hello"));
// output: Hello

function lastDigit(n) {
return Math.abs(n) % 10;
}
console.log(lastDigit(-123));
// output: 3

function isEven(n) {
return n % 2 === 0;
}
console.log(isEven(4));
// output: true


function compare(a, b) {
if (a > b) return "a>b";
if (a < b) return "a<b";
return "equal";
}
console.log(compare(5, 10));

// output: a<b

console.log(compare(5, 5));





