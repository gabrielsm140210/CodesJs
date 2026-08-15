const prompt = require('prompt-sync') ()

console.log("Welcome to your Driver's License Fiscal!")

let years = parseInt(prompt("How old are you?: "))
let test = prompt("Did you pass the driving test? (yes/no): ")

if (years < 18 || years >= 18 && test == "no") {
    console.log("Sorry, you are not allowed to get your driver's license yet.")
} else {
    console.log("Congratulations! You are allowed to get your driver's license.")
}