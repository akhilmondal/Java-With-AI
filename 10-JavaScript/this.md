# `this` & Method Borrowing Reference (`this.js`)

## 📌 Concept Overview
The `this` keyword refers to the execution context object. JavaScript provides three methods to manipulate `this`:
- **`call()`**: Invokes function immediately with `this` set, arguments passed individually.
- **`apply()`**: Invokes function immediately with `this` set, arguments passed as an array.
- **`bind()`**: Returns a new function with `this` permanently bound.

---

## 💻 Code Breakdown (`this.js`)

### 1. Method Borrowing with `call()`
```javascript
const dev1 = {
  name: "Dev1 : Akhil",
  code: function () {
    console.log("Hello Kaake !! mera name hai : " + this.name);
  },
};

const dev2 = {
  name: "Dev2 : Mondal",
  debug: function () {
    console.log("Bhai sun mai debug karta hun and mera name hai : " + this.name);
  },
};

dev1.code.call(dev2); // Borrowing dev1 method for dev2
dev2.debug.call(dev1); // Borrowing dev2 method for dev1
```

### 2. `call()` vs `apply()` vs `bind()`
```javascript
function introduce(city, role) {
  console.log(`kya bolti public mai boleto : ${this.name}, mai raheta boleto city : ${city} mai and mera kaam boleto hai : ${role}...`);
}

const user = {
  name: "Akhil bHai",
  city: "Mumbai",
};

introduce.call(user, "Pune", "SDE1");       // Arguments passed individually
introduce.apply(user, ["Hyderabad", "Developer"]); // Arguments passed as array

const returnedFunction = introduce.bind(user); // Returns bound function
returnedFunction("Mumbai", "CEO");

const introduceFromMumbai = introduce.bind(user, "Mumbai"); // Pre-binding arguments (Currying)
introduceFromMumbai("India");
```

---

## ❓ Frequently Asked Interview Questions
1. **What is the difference between `call` and `apply`?** Both execute the function immediately; `call` takes arguments individually, while `apply` takes an array of arguments.
2. **What does `bind` do?** It returns a new function with a permanently bound `this` context and optional pre-configured arguments.
