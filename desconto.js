const prompt = require('prompt-sync') ()

console.log("Welcome, to your descount system!")

let value = parseFloat(prompt("What is total value of products?: "))

let customertype = prompt("What is your customer type?(Normaly/Employee/VIP): ")

if (customertype === "vip") {
    console.log("You is entitled to a discount of 10%")
    some = 10 / 100
    value = some * value
} 
else if (customertype === "employee") {
    console.log("You is entitled to a discount of 20%")
    some = 20 / 100
    value = some * value 
} else {
    console.log("You not is entitled to a discount!")
}

console.log("Your total value is " + value)
