// infer Types

let userName = "thas";
let age = 21;

// defining types

let surname:string ="thas"
let weight:number =88;
let isOverWeighted :boolean = true;
let skills:string[] = ["js","css","ts"];
let empty :[]=[];
let details:{name : string, age:number}={
  name:"thas",
  age:21
};



// InterFace type
interface Info{
  name:string;
  age:number;
  isPlaced:boolean;
  LPA:number | null
}

let info : Info = {
  name:"abu",
  age:21,
  isPlaced:true,
  LPA:4
};

let intern2 : Info ={
  name:"thas",
  age:21,
  isPlaced:false,
  LPA:null
}

let skill : (string|number|boolean)[] = ["js","ts",10,45,true]

  // optional
interface Optional {name:string;age:number;place?:string}

  let option :Optional = {name:"thas",age:21}

  // functions

  type Details = {
    name:string;
    age:21
    salary:number;
    getName?: () => void;  
  }
  let userDetails : Details ={
    name:"gus",
    age:21,
    salary:10_02000
  }

  
  function getUserSalary({name , salary}: {name : string; salary: number}){
    return `${name} the salary is ${salary}`;
  }
  
 console.log(getUserSalary({name:"badru",salary:10_020}));

  
  
  function getUserName(userDetails: Details) : string {
    return userDetails.name;
  }

 const newValue =  getUserName(userDetails)

 newValue.at

 function noReturn (userDetails : Details) : void {
  console.log(userDetails.age);
  
 }

 noReturn(userDetails);

//  Named Types
type Status = "pending" | "completed" | "failure";

let current  : Status ="failure";

type afrah = "no brain" | "dwn syndrome" |"monkey";

let brain : afrah ="dwn syndrome" ;

// function overloading

function add1(num1:number | string ,num2:number | string) : number | string{
  if(typeof num1 === "string" || typeof num2 === "string" ){
    return num1 + "" + num2;
  }
  return num1 + num2;
}

add1(2,2)
add1(2,"2");

function add(num1 : string, num2 :string): string;
function add(num1 : number, num2 :number): number;
function add(num1:any ,num2:any) : any{
  return num1 + num2;
}

add(2,2)
add("2","2") 

// generics

function getAge<T>(age : T ) : T {
  return age;
}

getAge<number>(20);
getAge<string>("20");


type UserDetail ={
  name:string;
  age:number
}


const userDetail = {
  name :"thas",
  age :21
};


type AdminDetail ={
  fName: string;
  role:string
}
const adminDetails = {
  fName: "abu",
  role : "admin"
}

function getDetails <T>(details :T):T{
  return details;
}

const userValue = getDetails<UserDetail>(userDetail)
const adminValue = getDetails<AdminDetail>(adminDetails)

adminDetails.fName;
adminDetails.role;
userDetail.name;
userDetail.age;