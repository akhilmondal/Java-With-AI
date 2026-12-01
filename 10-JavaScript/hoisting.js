console.log(a); // ! var a got hoisted in js and initialised with the value undefined
var a = 10;
console.log(a);

console.log(b); // ! ReferenceError: Cannot access 'b' before initialization
// * in case of let and const hoisting happens but it will not get initialised...
let b = 10; // * once it will get initialised then  we can access it .
console.log(b);
