// todo **************************CALL()**************************//

//* Call in JavaScript = It is used to manupulate this in JavaScript.

// ! 1st Use : Use function of one object for another object.
const dev1 = {
  name: "Dev1 : Akhil",

  code: function () {
    console.log("Hello Kaake !! mera name hai : " + this.name);
  },
};

dev1.code();
//* now I want to call the same function code() of dev1 without creating another function for another object....

const dev2 = {
  name: "Dev2 : Mondal",
  debug: function () {
    console.log(
      "Bhai sun mai debug karta hun and mera name hai : " + this.name,
    );
  },
};

dev1.code.call(dev2);
dev2.debug.call(dev1);

// ! call() function ko immediately execute karta hai aur arguments individually pass karta hai.

function introduce(city, role) {
  console.log(
    `kya bolti public mai boleto : ${this.name}, mai raheta boleto city : ${city} mai and mera kaam boleto hai : ${role}... Samjhaa kya be ? `,
  );
}

introduce("Mumbai", "SDE1"); //! simple call of a function .......

const user = {
  name: "Akhil bHai",
  city: "Mumbai",
};

introduce.call(user, "Pune", "SDE1"); //! by using call i passed the value of this so that this.name will print Akhil bhai.....

// todo **************************APPLY()**************************//

//! same tareke se apply() call kar sakte hai but in apply we need to pass an array as arguments.
introduce.apply(user, ["Hyderabad", "Developer"]);

// todo **************************BIND()**************************//

//! Here we first bind an object to the function and then execute or run it .......
// ! And it returns a function which we will call later.
const returnedFunction = introduce.bind(user); // * bind the object to the function and return it.
returnedFunction("Mumbai","CEO"); // * call the returned function.

const introduceFromMumbai =
    introduce.bind(user, "Mumbai"); // * Pre bind the value too

introduceFromMumbai("India");
