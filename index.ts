// infer types(Implicit Types)


// let userName = "thasmeer";
// userName = 1

// let nums = 30_000;
// nums = "20"


//  defining Types (Explicit types)

// let userName: string = "thasmeer";
// let nums: number = 30_000;
// let value: boolean = true;
// let skills: string[] = ["js", "css", "TS"];
// let count: number[] = [1,2,3,4];
// let empty: [] = [];
// let userDetails: {name:string,age:number ,salary:number} = 
// {name:"thasmeer", age:21,salary:10_0000};

//  InterFace

// interface Details{
//     name:string; 
//     age:number;
//     salary:number;
//     gender:string;
//     getName: ()=> void
// }
// let userDetails:Details = 
// {
//     name:"thasmeer", 
//     age:21,
//     salary:10_0000,
//     gender:"male",getName() {
//         console.log(this.name);
        
//     },
// };

// // Type

// type Info = {

//     name:string; 
//     age:number;
//     salary:number;
//     gender:string;
//     getName: ()=> void;
// }


// let user : Info = {
//     name:"thasmeer",
//     age:21,
//     gender:"male",
//     salary:10_000,
//     getName() {
//         console.log(this.salary);
        
//     },
// }

// // Union/Optional

// type Information = {

//     name:string; 
//     age:number | string;
//     salary:number | string;
//     gender:string;
//     getName?: ()=> void;
// }


// let users : Information = {
//     name:"thasmeer",
//     age:"21",
//     gender:"male",
//     salary:10_000,
// }

// let skills :(string|number|boolean)[] = ["js","css",12,44,false]

// // function


// type Informative = {

//     name:string; 
//     age:number | string;
//     salary:number | string;
//     gender:string;
//     getName?: ()=> void;
// }

// let userss :Informative ={
//     name:"thasmeer",
//     age:"21",
//     gender:"male",
//     salary:10_000,
// }
 
// function getName(users:Informative){
//     return users.age;
// }

// const newValue = getName(users);


//  Named types
type StatusType =  'pending1' | 'completed1' | 'failed1';
type ToggleSwitch =  'on' | 'off';

let currentStatus : StatusType = "failed1";
let toggleSwitch : ToggleSwitch ="off";

toggleSwitch 

// from API
const response = 'pending';


if(response === 'pending'){
    currentStatus = 'pending1'
}

