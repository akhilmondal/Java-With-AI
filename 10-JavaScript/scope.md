# Scope Reference (`scope.js`)

## 📌 Concept Overview
**Scope** defines where variables and functions are accessible within your code. JavaScript features Global Scope, Function Scope (`var`), and Block Scope (`let`, `const`).

---

## 💻 Code Breakdown (`scope.js`)

### 1. Function Scope (`var`)
```javascript
var name = "Akhil";

function greet() {
  console.log(name);

  if ((name = "Akhil")) {
    {
      var age = 28; // Function scoped, ignores block `{}`
    }
  }

  console.log(age); // Output: 28
}

greet();
console.log(name);
// console.log(age); // ReferenceError: age is outside function scope
```
* **Explanation:** `var` variables ignore block boundaries (`{}`) and are scoped to the nearest function or global context.

### 2. Block Scope (`let` & `const`)
```javascript
if (true) {
  let job = "developer";
  console.log(job);
}
// console.log(job); // ReferenceError: job is block scoped

if (true) {
  const city = "Mumbai";
  console.log(city);
}
// console.log(city); // ReferenceError: city is block scoped
```

### 3. Mutability & Initialization
```javascript
let age = 27;
age = 28; // Allowed

const city = "Mumbai";
// city = "Pune"; // TypeError: Assignment to constant variable

// const name; // SyntaxError: Missing initializer in const declaration
```

---

## ❓ Frequently Asked Interview Questions
1. **Why is `let` preferred over `var`?** `let` provides block scoping, preventing accidental variable leakage and bugs associated with hoisting and redeclaration.
2. **Can you mutate properties of a `const` object?** Yes, `const` prevents reassignment of the variable binding itself, not the internal properties of objects/arrays.
