class Employee{
    nombre;
    salario;

    constructor(nombre, salario){
        this.nombre = nombre;
        this.salario = salario;
    }

    salAnual(){
        return this.salario * 12;
    }
}

class Manager extends Employee{
    departamento;
    bono; 

    constructor(nombre, salario, departamento, bono){
        super(nombre, salario);
        this.departamento = departamento;
        this.bono = bono;
    }

    salAnual(){
        return (this.salario * 12) + this.bono;
    }
}

let empleado = new Employee("isa", 2000000);
console.log("Empleado:", empleado.salAnual());

let manager = new Manager("sebas", 4000000, "ventas", 200000);
console.log("Manager:", manager.salAnual());