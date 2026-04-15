class BankAccount {
    numeroCuenta;
    saldo;

    constructor(numeroCuenta, saldoInicial){
        this.numeroCuenta = numeroCuenta;
        this.saldo = saldoInicial;
    }

    depositar(monto){
        this.saldo = this.saldo + monto;
        console.log("Depósito exitoso. Nuevo saldo: " + this.saldo);
    }

    retirar(monto){
        if(monto > this.saldo){
            console.log("Fondos insuficientes");
        } else {
            this.saldo = this.saldo - monto;
            console.log("Retiro exitoso. Nuevo saldo: " + this.saldo);
        }
    }

    mostrarSaldo(){
        console.log("Cuenta: " + this.numeroCuenta + " | Saldo: " + this.saldo);
    }
}


let cuenta1 = new BankAccount("001", 500);
let cuenta2 = new BankAccount("002", 1000);


cuenta1.mostrarSaldo();
cuenta1.depositar(200);
cuenta1.retirar(100);

cuenta2.mostrarSaldo();
cuenta2.retirar(1500); 
cuenta2.depositar(300);