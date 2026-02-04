var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
var Status;
(function (Status) {
    Status[Status["Pending"] = 0] = "Pending";
    Status[Status["Success"] = 1] = "Success";
    Status[Status["Failed"] = 2] = "Failed";
})(Status || (Status = {}));
function printSOrD(value) {
    console.log("Enum value:", value);
}
var move = Direction.Left;
var currentStatus = Status.Success;
printSOrD(move);
printSOrD(currentStatus);
console.log("Direction.Left=", move);
console.log("Status.Success=", currentStatus);
