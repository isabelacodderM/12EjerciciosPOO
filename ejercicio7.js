class Book {
    titulo;
    autor;
    año; 
    constructor(titulo, autor, año){
        this.titulo = titulo;
        this.autor = autor;
        this.año = año;
    }
    detalles(){
        return "Titulo: " + this.titulo + ", Autor:" + this.autor + ", Año de publicacion: " + this.año;
    }
}

class Ebook extends Book{
    precio;
    constructor(titulo, autor, año, precio){
        super(titulo, autor, año);
        this.precio = precio;
    }
    detalles(){
        return super.detalles() +
        ", Precio: " +this.precio;
    }
}

let libro = new Ebook ("El Tunel", "Ernesto Sabato", 1948, 80000);
console.log(libro.detalles());