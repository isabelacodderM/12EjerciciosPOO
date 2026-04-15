class Animal{
    especies;
    sonido;
    constructor (especies, sonido){
        this.especies = especies;
        this.sonido = sonido;
    }
    sonAnimal(){
        return "el " + this.especies + "hace: " + this.sonido;
    }
}
class Perro extends Animal{
    color; 
    constructor (especies, sonido, color){
        super (especies, sonido, color);
        this.color = color;
    }
    sonAnimal(){
        return "el " + this.especies + " hace: " + this.sonido + ", y es de color: " + this.color;
    }
}
let perrito = new Perro ("Pastor Aleman", "Guau", "Negro.");
console.log(perrito.sonAnimal());
