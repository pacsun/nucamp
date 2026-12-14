// syntax basics
function doNothingReturnNothing() {}

const doNothingReturnNothing1 = function () {};

const doNothingReturnNothing2 = () => {};

// function parameters 1
const greetUser = (userName) => {
  console.log("hi there, " + userName);
};
greetUser("Sam");

// function parameters 2
const greetUser1 = (userName, msg = "hi, ") => {
  console.log(msg + userName);
};
greetUser1("Donna");

// function parameters 3
const logMessage = (msg) => {
  console.log(msg);
};

const greetUser2 = (func, userName) => {
  func("Great to see you, " + userName);
};
greetUser2(logMessage, "Patrick");

// anonymous callback function
const greetUser3 = (func, userName) => {
  func("Good bye, " + userName);
};

greetUser3((msg) => console.log(msg), "Jane");

// return values
// const sum = (a,b) => {
//     return a + b;
//     };

// const sum = (a,b) => a + b;

// functions returning functions

const logMessage1 = (punctuation) => {
  return (msg) => console.log(msg + punctuation);
};

// store the return value of the function in a variable
const logConfused = logMessage1("??!?");

// value of the variable confused will be a FUNCTION
console.log(logConfused);
logConfused("what the heck"); // logs 'what the heck??!?'

const logExcited = logMessage1("!!!!!");
console.log(logExcited);
logExcited("actually this is pretty cool"); // logs 'this is pretty cool!!!!!'

logMessage1("test:");
logMessage1("??!?")("what the heck"); // logs 'what the heck??!?'
logMessage1("!!!!!")("this is pretty cool"); // logs 'this is pretty cool!!!!!'
