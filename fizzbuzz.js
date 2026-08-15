function fizzbuzz(fim) { 
    for (let fb = 1; fb <= fim; fb++) {
        if (fb % 2 === 0) {
            console.log("Fizz"); 
        } else {
            console.log(fb);
        }

    }
}

fizzbuzz(5);