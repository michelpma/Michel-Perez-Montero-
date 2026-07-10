let firstName = "Michel";
let lastName = "PMA";
let country = "Mexico";

console.log("Q1: My first name is ", firstName);
console.log("Q1: My last name is ", lastName);
console.log("Q1: I was born in ", country);

let floatingPoint = 1.22;
let integer = 16;
let negative = -2;
console.log("Q2: This is a floating point number: ", floatingPoint);
console.log("Q2: This is an integer: ", integer);
console.log("Q2: This is a negative number: ", negative);

let myTrueVariable = true;
let myFalseVariable = false;
console.log("Q3: I have 4 quaker parrots and 1 bristlenose pleco: ", myTrueVariable);
console.log("Q3: I like sweets: ", myFalseVariable);

let firstHelloString = "Hello, my name is " + firstName + " " + lastName + " and I was born in " + country;
let secondHelloString = `Hello, my name is ${firstName} ${lastName} and I was born in ${country}`;
console.log("Q4 first: ", firstHelloString);
console.log("Q4 second: ", secondHelloString);

let subtractionVariable = integer - floatingPoint;
let additionVariable = integer + negative;
console.log("Q5 subtract: ", subtractionVariable);
console.log("Q5 add: ", additionVariable);

let nameLength = firstName.length;
let firstInitial = firstName.charAt(0);
let lastInitial = lastName.charAt(0);
let capitalize = firstName.toUpperCase();
console.log("Q6 nameLength: ", nameLength);
console.log("Q6 firstInitial: ", firstInitial);
console.log("Q6 lastInitial: ", lastInitial);
console.log("Q6 capitalize: ", capitalize);

let answer;
if (integer > 10) {
    answer = true;
} else {
    answer = false;
}
console.log("Q7 answer: ", answer);
console.log("Q7 answer type: ", typeof (answer));

let age = 26;
if (age <= 30) {
    console.log("Q8: ", "Age is just a number!");
} else {
    console.log("Q8: ", "Young at heart!");
}

let exampleNum = 1.2220;
console.log("Q9 exampleNum before round: ", exampleNum);
exampleNum = Number(exampleNum.toFixed(2));
console.log("Q9 exampleNum after round: ", exampleNum);

function assignMessageString() {
    let message = "Welcome to Code the Dream!";
    return message;
}
console.log("Q10: ", assignMessageString());

function combineStrings() {
    let string1 = "Good";
    let string2 = "Evening";
    return string1 + " " + string2;
}
console.log("Q11: ", combineStrings());

function useParams(text) {
    return text.toUpperCase();
}
console.log("Q12: ", useParams("hello"));

let word1 = "Beautiful";
let word2 = "World";
function biggestStringLength(text1, text2) {
    let x = text1.length;
    let y = text2.length;

    if (x > y) {
        return x;
    } else {
        return y;
    }
}
console.log("Q13: ", biggestStringLength(word1, word2));
console.log("Q13 equal length test: ", biggestStringLength("cat", "dog"));
console.log("Q13 empty string test: ", biggestStringLength("", "hello"));

function returnRandomNum() {
    return Math.floor(Math.random() * 3) + 1;
}
console.log("Q14 random number: ", returnRandomNum());
console.log("Q14 random number: ", returnRandomNum());
console.log("Q14 random number: ", returnRandomNum());

function shakeMagic8Ball() {
    let x = returnRandomNum();
    let message;

    if (x == 1) {
        message = "It is certain";
    } else if (x == 2) {
        message = "Perhaps";
    } else if (x == 3) {
        message = "Absolutely not";
    }
    return message;
}
console.log("Q15 Magic 8 Ball: ", shakeMagic8Ball());