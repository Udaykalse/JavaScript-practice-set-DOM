class Person {
    constructor(name) {
        this.name = name;
        // this.fn = this.fn.bind(this); // 1st way
    }

    // fn = () => {  //2nd way
        fn () {
        console.log(this.name);
    }


}

// without 1st and 2nd error TypeError: Cannot read properties of undefined (reading 'name')

const person = new Person("Mr. K");
const copyfn = person.fn;
copyfn();