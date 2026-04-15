class Vehicle {
    marca;
    modelo;
    año;
    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }
    informacion(){
        return "marca: " +this.marca+ " modelo: "+this.modelo+ " año: " +this.año;
    }
}

class Car extends Vehicle{
    puertas;
    constructor (marca, modelo, año, puertas){
        super (marca, modelo, año)
        this.puertas=puertas;
    }

    informacion(){
    return super.informacion() + " Puertas: " + this.puertas;
}
}

let carrito = new Car ("Koenigsegg Jesko Absolut", "Definitivo", 2020, 2)
console.log (carrito.informacion());