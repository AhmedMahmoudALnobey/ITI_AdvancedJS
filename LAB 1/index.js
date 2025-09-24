//task1
function handleClick() {
    alert("Button clicked!");
}

document.querySelector("button").onclick = function() {
    alert("Button clicked!");
};

//task2
    setInterval(function() {
        console.log("Current Time: " + new Date().toLocaleTimeString());
    }, 1000);

    //task3
    let num1 = parseFloat(prompt("Enter the first number:"));
    let num2 = parseFloat(prompt("Enter the second number:"));
    let operator = prompt("Enter an operator:");
    let calculate = new Function("a", "b", "return a " + operator + " b;");
    alert("Result: " + calculate(num1, num2));
    //task4
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    let person1 = new Person("Ahmed", 22);
