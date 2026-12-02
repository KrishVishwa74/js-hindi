let score = "33abc" //string
// let score = "krish" //NaN
// let score = 24 //number
// let score = null //0
// let score = undefined //NaN
// let score = true // 1

console.log(typeof score);
console.log(typeof(score));

let ValueInNumber = Number(score) // Number(): made string to number 
console.log(typeof ValueInNumber);
console.log(ValueInNumber);


let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);

// 1 => true; 0 => false
// "" => false
// "krish" => true

let someNumber = 65

let stringNumber = String(someNumber)
console.log(stringNumber);
