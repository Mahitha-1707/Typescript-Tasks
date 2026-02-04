type Point={
    x:number;
    y:number;
};
function printCoordinates(point:Point){
    console.log("The x value is"+point.x);
    console.log("The y value is"+point.y);
}
printCoordinates({x:7,y:6})