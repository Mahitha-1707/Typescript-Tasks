function printInputValue(): void {
    const a: unknown = document.getElementById("username");
    const inputElement = a as HTMLInputElement;
    console.log("Input value:", inputElement.value);
}
printInputValue()
