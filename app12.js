async function foo() {
    console.log("Foo Start");
    await bar();
    console.log("Foo End");
}

async function bar() {
    console.log("Bar");
}

console.log("Script Start");
foo();
console.log("Script End");



// Script Start
// Foo start
// Bar
// Script End
// Foo End