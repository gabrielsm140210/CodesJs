function simularPoupanca(meses) {
    let saldo = 0;

    for (let mes = 1; mes <= meses; mes++) {
        saldo += 100
        
        if (mes % 3 === 0) {
            saldo += 50 
        }

        console.log("o seu saldo atual na poupança é de: " + saldo)
    }
}

simularPoupanca(4);