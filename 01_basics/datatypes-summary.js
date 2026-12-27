// Primitive

// 7 types : String, Number, BigInt, Boolean, undefined, Symbol, null

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 345678901234567n




// Reference (Non-Primitive)

// Array, Object, Function

const heros = ["Thor", "Iron Man", "Spiderman"]

let myObj = {
    name: "Shivang",
    age: 19
}

const myFunction = function() {
    console.log("Hello World");
}

console.log(typeof heros);

// https://262.ecma-international.org/5.1/#sec-11.4.3

// ******************************************************************









// Stack (Primitive) and Heap (Non-Primitive)

let myName = "Shivang"

let anotherName = myName
anotherName = "Shivang Ranjan"

console.log(myName);
console.log(anotherName);


let userOne = {
    email: "shivang@example.com",
    upi: "shivang@upi"

}

let userTwo = userOne

userTwo.email = "usertwo@example.com"

console.log(userOne.email);
console.log(userTwo.email);
