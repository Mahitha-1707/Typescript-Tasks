class Student{
    public name:string;
    private rollNo:number;
    readonly id:number;
    constructor(name:string,rollNo:number,id:number){
        this.name=name;
        this.rollNo=rollNo;
        this.id=id;
    }
    showRollNo():void{
        console.log("Roll No:", this.rollNo);
    }
}
const student1=new Student("Mahitha",584,7711);
console.log("ID:",student1.id);