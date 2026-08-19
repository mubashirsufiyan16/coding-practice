// let arr = [1, 2, 3, 4, 5];
// // console.log(arr);

// //map function
// // it returns new array
// let sum = arr.map((num) => num + num);
// console.log(sum);

// //filter function
// // it returns new filtered array
// let filtered = sum.filter((num) => num > 5);
// console.log(filtered);

// //reduce function
// // it returns single element
// let red = arr.reduce((pre, cur) => pre + cur);
// console.log(red);

// // forEach function
// // it returns undefined
// let each = arr.forEach((num) => console.log(num * 2));
// console.log(each);

// //find function
// // it returns the first element in the array that satisfies a given condition.
// let abc = arr.find((num) => num % 2 === 0);
// console.log(abc);

// // some function;
// // it returns boolean value
// let efg = arr.some((num) => num % 2 === 0);
// console.log(efg);

// //every function
// // it returns boolean value
// let xyz = arr.every((num) => num % 2 === 0);
// console.log(xyz);

// //function
// function func(a, b) {
//   console.log(a + b);
// }
// func(5, 10);
// console.log(typeof func);

// //object
// const car = {
//   name: "civic",
//   color: "white",
//   fullDetails: function () {
//     console.log(`${this.name} "&" ${this.color}`);
//   },
// };

// car.fullDetails();

// function myFunc(){
//     console.log(this)
// }
// myFunc()

// const parent = document.getElementById("parent");
// const child = document.querySelector(".child");

// parent.addEventListener("click", () => {
//     console.log("parent clicked");
// });
// child.addEventListener("click", () => {
//     console.log("child clicked");
//     event.stopPropagation()

// });

// const prom = new Promise((resolve, reject) => {
//   let success = true;

//     success ? console.log("Data Found")
//     :console.log("Data Not Found 4O4")
// });
// prom
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((data) => {
//     console.log(data);
//   });

// const arr = [10, 20, 30, 40, 50, 60, 70, 80, 90];

// let secondLargest = arr[0];
// let largest = arr[0];
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > largest) {
//     secondLargest = largest;
//     largest = arr[i];
//   }
// }
// console.log(secondLargest);
// const user=document.getElementById("name")
// const btn=document.querySelector("button")

// btn.addEventListener("click",()=>{
//   console.log(user.value)

// })
// console.log(user.value);

// user.addEventListener("input",()=>{
//   console.clear()
//   console.log(user.value)
// })

//normal object
const person={
  firstName:"Muhammad",
  lastName:"Mubashir",
  age:23
}

console.log(`First Name is ${person.firstName} and last name ${person.lastName} and age is ${person.age}`)

// object destructuring
const {firstName,lastName}=person

console.log(`${firstName} and ${lastName}`)