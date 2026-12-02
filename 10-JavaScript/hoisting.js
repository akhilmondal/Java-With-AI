console.log(a); // ! var a got hoisted in js and initialised with the value undefined
var a = 10;
console.log(a);

console.log(b); // ! ReferenceError: Cannot access 'b' before initialization
// * in case of let and const hoisting happens but it will not get initialised...
let b = 10; // * once it will get initialised then  we can access it .
console.log(b);

//! ---------------------------Function Hoisting-----------------------------

// 1. Function Declaration (Fully Hoisted)
sayHello(); // Works because function declarations are fully hoisted with their body

function sayHello() {
  console.log("Hello from Function Declaration!");
}

// 2. Function Expression with var (Not fully hoisted)
// sayHelloExpr(); // ! TypeError: sayHelloExpr is not a function (since var is hoisted as undefined)

var sayHelloExpr = function () {
  console.log("Hello from Function Expression!");
};

sayHelloExpr(); // Works here after assignment

