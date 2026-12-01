//! ---------------------------Var Scope = Function Scope-----------------------------

// * if, for ya simple {} block ke andar declare kiya toh block ke bahar bhi accessible,
// * provided you're still inside the same function.
var name = "Akhil";

function greet() {
  console.log(name);

  if ((name = "Akhil")) {
    {
      var age = 28;
    }
  }

  console.log(age);
}

greet();
console.log(name);
// console.log(age); // ! ReferenceError: as ye function ke bahar call ho raha hai .

//! ---------------------------Let Scope = Block Scope-----------------------------

if (true) {
  let job = "developer";
  console.log(job);
}

// console.log(job); // ! ReferenceError: job is not defined == because ye block scoped hai ,
// ! block ke bahar use nahi kar sakte

//! ---------------------------Const Scope = Block Scope-----------------------------
if (true) {
  const city = "Mumbai";
  console.log(city);
}

console.log(city); // ! ReferenceError: job is not defined == because ye block scoped hai ,
// ! block ke bahar use nahi kar sakte

let age = 27;
age = 28; // Allowed

const city = "Mumbai";
city = "Pune"; // TypeError

//const variable ko initialise karna compulsory hai.
//Error: 'const' declarations must be initialized.
// const name; // SyntaxError

// ! Variable Shadowing
let name = "Akhil";

function test() {
  let name = "Rahul";

  console.log(name);
}

test();

console.log(name);

// Output:
// Rahul
// Akhil
// *Why?
// *- Inside test(), JavaScript finds the local name first.
// *- Outside test(), JavaScript finds the global name.
// * The inner variable shadows the outer variable. It does not overwrite it.

// * Why? JavaScript variable ko function ke lexical environment mein search karta hai:
// * 1. Current scope (inner) mein x search karega.
// * 2. Nahi mila toh parent scope (outer) mein search karega.
// * 3. Wahan bhi nahi mila toh global scope mein search karega.
// * 4. Kahin nahi mila toh ReferenceError.



// !When JavaScript finds a locally declared variable, it uses that variable rather than searching the parent scope.

// *JavaScript variable lookup
// *1. Current scope mein variable search karo.
// *2. Mila toh wahi use karo.
// *3. Nahi mila toh parent scope mein jao.
// *4. Aise hi global scope tak search karo.
// *5. Kahin nahi mila toh ReferenceError.