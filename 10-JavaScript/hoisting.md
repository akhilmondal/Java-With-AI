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

### Step-by-Step Analysis:
1. **`var` Hoisting:**
   - `var a` is hoisted and initialized with `undefined`.
   - Accessing `a` before assignment returns `undefined` without throwing an error.
2. **`let` / `const` Hoisting (Temporal Dead Zone):**
   - `let b` is hoisted **without** initialization.
   - Accessing `b` before the declaration line throws a `ReferenceError` because it resides in the **Temporal Dead Zone (TDZ)**.

---

## ❓ Frequently Asked Interview Questions
1. **What is the Temporal Dead Zone (TDZ)?** The period between entering scope and the actual variable declaration where `let` and `const` variables cannot be accessed.
2. **Are `let` and `const` hoisted?** Yes, they are hoisted to the top of their block, but unlike `var`, they are not auto-initialized with `undefined`.
