// // Array Practics
// // let name = ["Hammad" , "Saeed" , "Ali" , "Ahmad"];
// // console.log(name[0] + name.length);



// // Level 2 – Array Methods;
// // Push Method
// let courties = ["Pakistan" , "United Kingdom", "United State"];
// courties.push("China");
// console.log(courties);


// // Pop Method
// let removes = ["Pakistan" , "United Kingdom", "United State"];
// removes.pop("China");
// console.log(removes);


// // // Question 6: unshift() and shift()
// // unshift()
// let skills = ["HTML" , "CSS" , "JAVASCRIPT"];
// skills.unshift("Node Js");
// console.log(skills);



// // shift() Method
// let shift = ["HTML" , "CSS" , "JAVASCRIPT"];
// shift.shift("CSS");
// console.log(shift);


// // Level 3 – Intermediate Arrays
// // Array Length
// let number = ["10" , "12" , "17" , "20" , "44"];
// let length = number.length;
// console.log(length);



// // Question 8: indexOf()
// let index = ["10" , "12" , "17" , "20" , "44"];
// let indexresult = number[2];
// console.log(indexresult);



// // Question 9: includes() Include Function
// let Skills = ["HTML", "CSS" , "JavaScript"];
// let result = Skills.includes("CSS");
// console.log(result);

// // Question 10: For Loop
// let names = ["Hammad", "Ali", "Rayyan"];
// for (i = 0; i < names.length; i++){
//     console.log("Muhammad " + names[i]);
// }

// // Question No: 11 Math Generated
// let num = "20.6"
// let print = Math.round(num);
// console.log(print)



// let nam = ["hammd", "Ali", "Qasim" , "Umer", "Saeed"];
// nam.push("Khan");
// nam.shift("hammd");
// nam.splice("Umer")
// console.log(nam);

// let nam = ["hammd", "Ali", "Qasim" , "Umer", "Saeed"];
// let result = nam.slice(1 , 4);
// console.log(result)

// let student = ["Ali", "Hammad", "Umer", "Saeed"];
// function hammad(){
//         let pick = student.slice(1, 3);
//         console.log(pick);
// }


let operatore = prompt("Enter Your Number");
if(operatore >= 40 && operatore < 100){
    console.log("You have Pass the Exam")
} else{
    console.log("Your Have Not Qualify")
}
