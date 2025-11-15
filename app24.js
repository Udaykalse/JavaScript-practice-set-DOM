const user = {
    name: "Uday",
    // b: function greet() { //Uday
    greet(){

        console.log("Hello " + this.name);
    }
};
const greetCopy = user.greet;
// user.b(); //Uday
greetCopy();