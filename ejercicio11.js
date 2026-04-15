class BankAccount {
    id;
    titular;
    saldo;

    constructor(id, titular, saldo) {
        this.id = id;
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto) {
        this.saldo += monto;
        return `Depósito realizado. Nuevo saldo: ${this.saldo}`;
    }

    retirar(monto) {
        if (monto <= this.saldo) {
            this.saldo -= monto;
            return `Retiro exitoso. Saldo restante: ${this.saldo}`;
        } else {
            return "Saldo insuficiente para retirar";
        }
    }

    transferir(monto, destino) {
        if (monto <= this.saldo) {
            this.saldo -= monto;
            destino.saldo += monto;
            return `Transferencia de ${monto} a ${destino.titular} exitosa`;
        } else {
            return "Error: Fondos insuficientes para transferir";
        }
    }
}

let cuenta1 = new BankAccount(1, "Maidy", 1000);
let cuenta2 = new BankAccount(2, "Jhonny", 500);

console.log(cuenta1.depositar(200)); 
console.log(cuenta1.transferir(400, cuenta2)); 

console.log(`Saldo final Maidy: ${cuenta1.saldo}`);
console.log(`Saldo final Jhonny: ${cuenta2.saldo}`);