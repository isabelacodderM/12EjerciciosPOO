class Universidad {
    nombre;
    departamentos;

    constructor(nombre) {
        this.nombre = nombre;
        this.departamentos = []; 
    }

    agregarDepto(nombreDepto) {
        this.departamentos.push(nombreDepto);
        return `Departamento de ${nombreDepto} agregado a la ${this.nombre}`;
    }

    eliminarDepto(nombreDepto) {
        let index = this.departamentos.indexOf(nombreDepto);
        
        if (index !== -1) {
            this.departamentos.splice(index, 1);
            return `Departamento de ${nombreDepto} eliminado`;
        } else {
            return `El departamento ${nombreDepto} no existe`;
        }
    }

    mostrarDeptos() {
        if (this.departamentos.length > 0) {
            return `Departamentos actuales: ${this.departamentos.join(", ")}`;
        } else {
            return "La universidad no tiene departamentos registrados";
        }
    }
}

let miU = new Universidad("SENA");

console.log(miU.agregarDepto("Sistemas"));
console.log(miU.agregarDepto("Diseño"));
console.log(miU.agregarDepto("Contabilidad"));

console.log(miU.mostrarDeptos());

console.log(miU.eliminarDepto("Diseño"));

console.log(miU.mostrarDeptos());