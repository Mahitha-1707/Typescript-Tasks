var Student = /** @class */ (function () {
    function Student(name, rollNo, id) {
        this.name = name;
        this.rollNo = rollNo;
        this.id = id;
    }
    Student.prototype.showRollNo = function () {
        console.log("Roll No:", this.rollNo);
    };
    return Student;
}());
var student1 = new Student("Mahitha", 584, 7711);
console.log("ID:", student1.id);
