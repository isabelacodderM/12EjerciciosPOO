class Persona{
nombre;
edad;
pais;
    constructor(nombre, edad, pais){
        this.nombre = nombre;
        this.edad = edad;
        this.pais = pais;

    }
    informacion(){
        return "nombre: " +this.nombre+ " edad: "+this.edad+ " pais: " +this.pais;
    }
}

let persona1 = new Persona("Andre", 18, "Colombia");
let persona2 = new Persona("yeri muah", 30, "México");

console.log(persona1.informacion());
console.log(persona2.informacion());