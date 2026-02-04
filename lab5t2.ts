type Operation=(a:number,b:number)=>number;
let add:Operation=(a,b)=>a+b;
let multiply:Operation=(a,b)=>a*b;
console.log(add(5,3));
console.log(multiply(7,4));