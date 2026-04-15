class Rectangle {
ancho;
alto; 
    constructor(ancho, alto){
        this.ancho = ancho;
        this.alto = alto;
    }
    area(){
        return this.ancho * this.alto;
    }
    perimetro(){
        return 2 * (this.ancho + this.alto);
    }
}

let area = new Rectangle (12, 5);
let perimetro = new Rectangle (5, 2);

console.log(area.area());
console.log(perimetro.perimetro());