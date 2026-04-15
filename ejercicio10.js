class Product {
    id;
    nombre;
    precio;

    constructor(id, nombre, precio) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }

    infoProducto() {
        return "id: " + this.id + ", Nombre: " + this.nombre + ", precio: " + this.precio;
    }

    precioTotal(cant) {
        return this.precio * cant;
    }
}

class PersonalCareProduct extends Product {
    garantia;

    constructor(id, nombre, precio, garantia) {
        super(id, nombre, precio);
        this.garantia = garantia;
    }

    precioTotal(cant) {
        let totalBase = super.precioTotal(cant);
        let costoGarantia = 10000; // ejemplo fijo o puedes calcularlo

        return totalBase + costoGarantia;
    }
}

let garan = new PersonalCareProduct(1, "crema para peinar", 50000, "2 meses");

console.log("Precio total:", garan.precioTotal(2));