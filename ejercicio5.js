class Shape{
    calArea(){  
    }

}
class Circle extends Shape{
    radio;
    constructor(radio){
        super();
        this.radio = radio;
    }
    calArea(){
        return Math.PI * this.radio * this.radio;
    }
}

class Triangle extends Shape {
    base;
    altura;

    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }

    calArea() {
        return (this.base * this.altura) / 2;
    }
}


let circulo = new Circle(20);
let triangulo = new Triangle(7, 3);

console.log("Área del círculo:", circulo.calArea());
console.log("Área del triángulo:", triangulo.calArea());