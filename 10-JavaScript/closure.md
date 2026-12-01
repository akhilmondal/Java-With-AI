# Closure Reference (`closure.js`)

## 📌 Concept Overview
A **closure** is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). Closures allow an inner function to access an outer function's scope even after the outer function has returned.

---

## 💻 Code Breakdown (`closure.js`)

### 1. Basic Closure Example
```javascript
function outer(){
    let name = "Akhil";

    function inner(){
        console.log(name);
    }
    return inner;
}

const result = outer();
result(); // Output: Akhil
```
* **Explanation:** 
  - `outer()` initializes `name = "Akhil"` and returns the `inner()` function.
  - When `outer()` finishes execution, its local scope would normally be destroyed.
  - However, because `inner()` closes over `name`, JavaScript retains the lexical environment in memory.
  - Invoking `result()` calls `inner()`, which successfully logs `"Akhil"`.

### 2. Memory Leak / Data Retention Example
```javascript
let data;
function createData(){
    let dataPool = new Array(100000).fill("Akhil");

    data = function(){
        console.log(dataPool[0]);
    }
}

createData();
data();
data = null; // Clean up reference to allow garbage collection
```
* **Explanation:**
  - `createData()` allocates a large array (`dataPool`) of 100,000 elements.
  - The closure assigned to `data` maintains a reference to `dataPool`, preventing garbage collection.
  - Setting `data = null` releases the closure reference, allowing the garbage collector to reclaim the memory.

---

## ❓ Frequently Asked Interview Questions
1. **What is a closure?** A function bundled with its lexical environment, allowing access to outer scope variables after the outer function has returned.
2. **How can closures cause memory leaks?** Retaining references to large data structures or DOM nodes inside a closure prevents garbage collection until the closure itself is garbage collected or unassigned.
