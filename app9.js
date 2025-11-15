const add = (a, b) => {
    return a + b;
};

const add1 = (a, b) => a + b;

console.log(add(12, 2));
console.log(add1(12, 2));
// Argumnets

const addNUmbers = (...argument) => {
    console.log(argument);
}
console.log(addNUmbers(1, 2, 3, 4));

// Hoisting

const sayHello = () => {
    console.log("Hello ")
}

sayHello();

// This Keyword
const value =21;
const obj = {
    value: 20,
    myFunction: () => {
        console.log("value of this value:- " + this.value); //undefined
    },
};


obj.myFunction();









