// Task 1 — Basic Function
function welcomeUser(name) {
    console.log("Welcome " + name);
}
welcomeUser("Naveen");

// Task 2 — Parameter + Return
function squareNumber(num) {
    return num * num;
}
console.log(squareNumber(5));

// Task 3 — Object Function
const employee = {
    name: "Rahul",
    salary: 50000
};
function employeeBonus(bonus) {
    console.log(employee.name);
    console.log(employee.salary + bonus);
}
employeeBonus(5000);

// Task 4 — Scope Checking
function checkScope() {
    if (true) {
        var a = "I am var";
        let b = "I am let";
        const c = "I am const";

        console.log(a);
        console.log(b);
        console.log(c);
    }
    // var works outside block
    console.log(a);

    // let and const give error outside block
    // console.log(b);
    // console.log(c);
}
checkScope();

// Task 5 — Arrow Function
const add = (a, b) => {
    console.log(a + b);
};
add(5, 10);

// Task 6 — Callback Function
function multiply(a, b) {
    return a * b;
}
function calculator(callback, num1, num2) {
    return callback(num1, num2);
}
console.log(calculator(multiply, 5, 2));

// Task 7 — Generator Function
function* offers() {
    yield "50% OFF";
    yield "Free Delivery";
    yield "Cashback";
}
const offerList = offers();
console.log(offerList.next().value);
console.log(offerList.next().value);
console.log(offerList.next().value);

// Task 8 — Default Parameter
function student(name, course = "JavaScript") {
    console.log("Name:", name);
    console.log("Course:", course);
}
student("Dhivakar");
student("Naveen", "React");

// Task 9 — Currying
function multi(a) {
    return function (b) {
        return function (c) {
            return a * b * c;
        };
    };
}
console.log(multi(2)(3)(4));

// Task 10 — Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray);

// Task 11 — Object Spread
const obj1 = {
    name: "Navi"
};
const obj2 = {
    role: "Developer"
};
const mergedObject = {
    ...obj1,
    ...obj2
};
console.log(mergedObject);

// Task 12 — Rest Operator
function numbers(...num) {
    console.log(num);
    let total = 0;
    for (let value of num) {
        total += value;
    }
    console.log(total);
}
numbers(1, 2, 3, 4);

// Mini Challenge — Student System
let students = [];
function addStudent(name, marks) {
    const student = {
        name,
        marks
    };
    students.push(student);
}
function printStudents() {
    console.log("Student List");
    students.forEach((student, index) => {
        console.log(
            index + 1 + ". " +
            student.name + " - " +
            student.marks
        );
    });
}
function calculateMarks(student, callback) {
    return callback(student.marks);
}
function addBonus(marks) {
    return marks + 10;
}
function totalMarks(...marks) {
    let total = 0;
    for (let value of marks) {
        total += value;
    }
    return total;
}
addStudent("Rahul", 70);
addStudent("Naveen", 80);
addStudent("Arun", 90);

printStudents();

console.log(
    calculateMarks(students[0], addBonus)
);
const newStudents = [
    ...students,
    {
        name: "Kumar",
        marks: 95
    }
];
console.log(newStudents);
console.log(
    totalMarks(70, 80, 90, 95)
);