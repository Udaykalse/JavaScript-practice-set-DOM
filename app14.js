let x = [null, 0, "o", false, 'a'];
let y = x.filter((val) => val);
console.log(y);


function getAge() {
    "use strict";
    age = 21;
    console.log(age);
}

// getAge();

var obj = {
    a: 1,
    b: function () {
        console.log(this.a);
    },
}

var stor = obj.b;
stor.call({ a: 2 });//2
stor.apply({ a: 3 });  //3
stor.bind({ a: 4 })(); //4

stor.b();//1
// console.log(stor.b());//undefined

