enum Direction{
    Up,Down,Left,Right   
}
enum Status{
    Pending,
    Success,
    Failed
}
function printSOrD(
    value:Direction|Status):void{
    console.log("Enum value:",value);
}
const move:Direction=Direction.Left;
const currentStatus:Status=Status.Success;
printSOrD(move);
printSOrD(currentStatus);
console.log("Direction.Left=",move);
console.log("Status.Success=",currentStatus);
