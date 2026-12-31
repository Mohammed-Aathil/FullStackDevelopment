// let student = {
//   name: "Aathil",
//   course: "Full Stack",
//   age: 21
// };

// for (let key in student) {
//   console.log(key + ":", student[key]);
// }

/* const addNum = function(a,b){
return a+b;
}
console.log(addNum(2,3));
 */

// let fname;
// function student(fname = "naveen"){
//     let c = "fname"
// return fname;
// }
// console.log(student(fname));

// let fruit = ["Apple","Orange","Palam"]
// for(let fruits of fruit){
//     console.log(fruits)
//     console.log(typeof(fruits))
// }

// let i = 1;
// while(i<=12){
//     console.log(`Hello ${i} Nanba`);
//     i++;
// }

// let i= 1;
// do {
//     console.log(`Hello ${i} Bro`);
//     i++;
// }while(i<=12)

let amount = 1000;
try{
    if(amount > 1500){
        throw new Error("no amount");
    }
    console.log("have amount");
}
catch(error){
    console.log("Error:",error.message);
}
finally{
    console.log("successfully")
}