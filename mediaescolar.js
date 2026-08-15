const prompt = require('prompt-sync') ()

console.log("Welcome to your note school system!")

n1 = parseFloat(prompt("What is your first note?: ").replace(",", "."))
n2 = parseFloat(prompt("What is your second note?: ").replace(",", "."))
n3 = parseFloat(prompt("What is your third note?: ").replace(",", "."))
n4 = parseFloat(prompt("What is your quarter note?: ").replace(",", "."))

some1 = n1 + n2 + n3 + n4
some2 = some1 / 4

console.log("your note is: " + some2)

if (some2 >= 7) {
    console.log("You passed!")
}
else if (some2 >= 5) {
    console.log("You have to take a make-up exam")
} else {
    console.log("You reproved!")
}