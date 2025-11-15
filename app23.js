const person = {
    name: "Udaysinh",
    job: "SDE",
};

const { name, job, age = 25 } = person;
console.log(name, job, age);