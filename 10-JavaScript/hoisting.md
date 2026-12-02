# Hoisting Reference (`hoisting.js`)

## 📌 Concept Overview
**Hoisting** is JavaScript's behavior of moving variable and function declarations to the top of their respective scopes during the compilation phase before execution.

---

## 💻 Code Breakdown (`hoisting.js`)

```javascript
console.log(a); // Output: undefined
var a = 10;
console.log(a); // Output: 10

console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 10; 
console.log(b); // Output: 10
```

### 1. `var` Hoisting
- `var a` is hoisted and initialized with `undefined`.
- Accessing `a` before assignment returns `undefined` without throwing an error.

### 2. `let` / `const` Hoisting (Temporal Dead Zone)
- `let b` is hoisted **without** initialization.
- Accessing `b` before the declaration line throws a `ReferenceError` because it resides in the **Temporal Dead Zone (TDZ)**.

---

## 🚀 Function Hoisting Examples

### 1. Function Declaration (Fully Hoisted)
```javascript
sayHello(); // Works! Output: Hello from Function Declaration!

function sayHello() {
  console.log("Hello from Function Declaration!");
}
```
* **Explanation:** Function declarations are **fully hoisted** along with their entire function body, meaning they can be called before they appear in the code.

---

### 2. Function Expression with `var` (Not Fully Hoisted)
```javascript
// sayHelloExpr(); // TypeError: sayHelloExpr is not a function

var sayHelloExpr = function () {
  console.log("Hello from Function Expression!");
};

sayHelloExpr(); // Works after assignment
```
* **Explanation:** Only the variable declaration (`var sayHelloExpr`) is hoisted and initialized with `undefined`. Calling it before assignment throws a `TypeError` (`sayHelloExpr is not a function`) because it is not yet a function.

---

## ❓ Frequently Asked Interview Questions
1. **What is the Temporal Dead Zone (TDZ)?** The period between entering scope and the actual variable declaration where `let` and `const` variables cannot be accessed.
2. **What is the difference in hoisting between Function Declarations and Function Expressions?** Function declarations are fully hoisted (both name and implementation), whereas function expressions follow variable hoisting rules (e.g., `var` results in `undefined` initially).
