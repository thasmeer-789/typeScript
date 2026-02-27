// infer types(Implicit Types)
var userDetails = {
    name: "thasmeer",
    age: 21,
    salary: 100000,
    gender: "male",
    getName: function () {
        console.log(this.name);
    },
};
var AdminDetails = {
    name: "thasmeer",
    age: 21,
    salary: 100000,
    gender: "male",
    getName: function () {
        console.log(this.age);
    },
};
