interface Student{
    name:string;
    marks:number;
}
const students:Student[]=[
    {name:"Mahitha",marks:90},
    {name:"Swapna",marks:92},
    {name:"Tulasi",marks:93}
];
students.forEach(student=>{
    console.log(student.name,student.marks);
});