// infer Types
var userName = "thas";
var age = 21;
// defining types
var surname = "thas";
var weight = 88;
var isOverWeighted = true;
var skills = ["js", "css", "ts"];
var empty = [];
var details = {
    name: "thas",
    age: 21
};
var info = {
    name: "abu",
    age: 21,
    isPlaced: true,
    LPA: 4
};
var intern2 = {
    name: "thas",
    age: 21,
    isPlaced: false,
    LPA: null
};
var skill = ["js", "ts", 10, 45, true];
var option = { name: "thas", age: 21 };
var userDetails = {
    name: "gus",
    age: 21,
    salary: 1002000
};
function getUserSalary(_a) {
    var name = _a.name, salary = _a.salary;
    return "".concat(name, " the salary is ").concat(salary);
}
console.log(getUserSalary({ name: "badru", salary: 10020 }));
function getUserName(userDetails) {
    return userDetails.name;
}
var newValue = getUserName(userDetails);
newValue.at;
function noReturn(userDetails) {
    console.log(userDetails.age);
}
noReturn(userDetails);
var current = "failure";
