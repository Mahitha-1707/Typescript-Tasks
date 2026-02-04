interface Calculator{
    add(a:number,b:number):number;
    multiply(a:number,b:number):number;
}
const calculator:Calculator={
    add(a:number,b:number):number{
        return a+b;
    },
    multiply(a:number,b:number):number{
        return a*b;
    }
};
console.log(calculator.add(10,11))
console.log(calculator.multiply(10,5))