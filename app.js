// // Ask user for name and age
// let userName = prompt("Enter your name:");
// let userAge = prompt("Enter your age");

// // Welcome message
// alert("Welcome " + userName + "! You are " + userAge + " years old.");

// // Print in console
// console.log("Name:", userName);
// console.log("Age:", userAge);


// function checkGrade(marks) {
//   if (marks >= 80) {
//     console.log("A Grade");
//   } else {
//     if (marks >= 70) {
//       console.log("B Grade");
//     } else {
//       if (marks >= 60) {
//         console.log("C Grade");
//       } else {
//         if (marks >= 50) {
//           console.log("Pass");
//         } else {
//           console.log("Fail");
//         }
//       }
//     }
//   }
// }

// checkGrade(85);
// checkGrade(75);
// checkGrade(65);
// checkGrade(55);
// checkGrade(40);


// for (let i = 1; i <= 50; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }


// let count = 10;

// while (count >= 1) {
//   console.log(count);
//   count--;
// }


// let students = ["Ali", "Ahmed", "Sara", "Zain"];

// students.push("Fatima");
// students.shift();
// students.unshift("Usman");
// students.pop();

// console.log(students);


// let numbers = [10, 20, 30, 40, 50, 60];

// let newArray = numbers.slice(1, 4);

// numbers.splice(2, 2);

// console.log("New Array:", newArray);
// console.log("Original Array:", numbers);

// let student = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi",
//   course: "JavaScript"
// };

// console.log(student.name);
// console.log(student.city);

// let students = [
//   { name: "Ali", marks: 80 },
//   { name: "Sara", marks: 92 },
//   { name: "Ahmed", marks: 65 },
//   { name: "Zain", marks: 50 }
// ];

// let names = students.map(function(student) {
//   return student.name;
// });

// console.log(names);

// let students = [
//   { name: "Ali", marks: 80 },
//   { name: "Sara", marks: 92 },
//   { name: "Ahmed", marks: 65 },
//   { name: "Zain", marks: 50 }
// ];

// students.forEach(function(student) {
//   console.log(student.name + " scored " + student.marks + " marks.");
// });

// function findTopper(students) {
//   let topper = students[0];

//   for (let i = 1; i < students.length; i++) {
//     if (students[i].marks > topper.marks) {
//       topper = students[i];
//     }
//   }

//   console.log("Topper:", topper.name);
//   console.log("Marks:", topper.marks);
// }

// let students = [
//   { name: "Ali", marks: 80 },
//   { name: "Sara", marks: 44 },
//   { name: "Ahmed", marks: 65 },
//   { name: "Zain", marks: 50 }
// ];

// findTopper(students);