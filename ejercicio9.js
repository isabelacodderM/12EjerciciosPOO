class Bank {
    nombre;
    sucursales;

    constructor(nombre) {
        this.nombre = nombre;
        this.sucursales = [];
    }

    agregarSucursal(nombreSucursal) {
        this.sucursales.push(nombreSucursal);
        return `Sucursal '${nombreSucursal}' agregada a ${this.nombre}`;
    }

    eliminarSucursal(nombreSucursal) {
        let index = this.sucursales.indexOf(nombreSucursal);

        if (index !== -1) {
            this.sucursales.splice(index, 1);
            return `Sucursal '${nombreSucursal}' eliminada correctamente`;
        } else {
            return `Error: La sucursal '${nombreSucursal}' no existe`;
        }
    }

    mostrarSucursales() {
        if (this.sucursales.length > 0) {
            return `Sucursales de ${this.nombre}: ${this.sucursales.join(" - ")}`;
        } else {
            return `${this.nombre} no tiene sucursales registradas aún`;
        }
    }
}

let miBanco = new Bank("Bancolombia");

console.log(miBanco.agregarSucursal("Centro"));
console.log(miBanco.agregarSucursal("Norte"));
console.log(miBanco.agregarSucursal("Sur"));

console.log(miBanco.mostrarSucursales());

console.log(miBanco.eliminarSucursal("Norte"));

console.log(miBanco.mostrarSucursales());