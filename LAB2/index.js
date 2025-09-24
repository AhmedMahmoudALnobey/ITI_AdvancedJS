//task1
function Person(name, age) {
    this.name = name;
    this.age = age;
}
Person.prototype.PrintPerson = function() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
};
function Student(name, age, faculty, totalMark = 0) {
    Person.call(this, name, age);
    this.faculty = faculty;
    this.totalMark = totalMark;
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;
Student.prototype.PrintStudent = function() {
    console.log(`Name: ${this.name}, Age: ${this.age}, Faculty: ${this.faculty}, Total Mark: ${this.totalMark}`);
};
const student = new Student("Ahmed", 22, "IT",99);
student.PrintPerson();
student.PrintStudent();

//task2
function createCourse(title, instructor, duration) {
    return {
        title: title,
        instructor: instructor,
        duration: duration,
        printCourse: function() {
            console.log(`Title: ${this.title}, Instructor: ${this.instructor}, Duration: ${this.duration} hours`);
        }
    };
}
const course = createCourse("JavaScript", "Ahmed", 27);
course.printCourse();

//task3
var updateClickCount = (function(){
    var counter = 0;
    
    return function(){
        ++counter;
        document.getElementById("spnCount").innerHTML = counter;
    }
})();
document.getElementById("btnClick").addEventListener("click", updateClickCount);


//task4
const user = {
    firstName: "ahmed",
    lastName: "elnobey",
    greet: function() {
        console.log(`Hello, ${this.firstName} ${this.lastName}!`);
    }
};
const admin = {
    firstName: "Admin",
    lastName: "User"
};
user.greet.call(admin);
user.greet.apply(admin);
const boundGreet = user.greet.bind(admin);
boundGreet();
