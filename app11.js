async function test() {
    console.log("1");
    await console.log("2");
    console.log("3");
}

console.log("4");
test();
console.log("5");

// 4>1>2>5>3


console.log("--------------------------------------");




console.log(!!"");
console.log(!!0);
console.log(!!"0");
console.log(!![]);
