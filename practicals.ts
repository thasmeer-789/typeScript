// 1
interface Details {

    name:string;
    age:number;
    grade:string;
    isPassed:boolean

}

let student1:Details={
    name:"thasmeer",
    age:21,
    grade:"B+",
    isPassed:true
}

let student2:Details={
    name:"majroop",
    age:21,
    grade:"A",
    isPassed:true
}

// 2

function calculateDiscount(price: number,discount:number): number {
     return price - (price * discount)/100;
} 
console.log(calculateDiscount(1000,10));


// 4

type Employee = {
  name: string;
  salary: number;
  department?: string;
}

let employee1:Employee ={
    name:"thas",
    salary:14250
}

let employee2:Employee ={
    name:"thas",
    salary:14250,
    department:"BCA"
}

function printEmployee(emp : Employee): void{
    if(emp.department){
        console.log(`${emp.name} works in ${emp.department}`);
        
    }else{
        console.log(`${emp.name} has no department assigned`);
        
    }
}

printEmployee(employee1);
printEmployee(employee2);