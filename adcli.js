function analisarClimaComWhile(limite) {
    let temperatura = 30;

    let dia = 1; 

    while (dia <= 7) {
        
        temperatura += 2;

        if (temperatura >= 37) {
            console.log(temperatura + " graus -> PERIGO!!!")
        } else {
            console.log(temperatura + " graus")
        }
        dia++; 
    }
}

analisarClimaComWhile(38);