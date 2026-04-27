// Prácticas Objetos Literales
// 1. Crear un objeto Persona
// Enunciado:
// Crea un objeto persona que tenga las propiedades: nombre, edad, y ciudad.
//  Luego, imprime cada propiedad por separado en la consola.

const persona = {
    nombre: "inigo",
    edad: 31,
    ciudad: "Donostia",
};

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);


// 2. Modificar propiedades
// Enunciado:
// A partir del objeto persona anterior,
//  cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión.
//  Luego, imprime el objeto actualizado en la consola.

persona.ciudad = "bilbao";
persona.coche = "renault";

console.log(persona)

// 3. Objeto Libro
// Enunciado:
// Crea un objeto llamado libro con las propiedades titulo, autor, y añoPublicacion.
//  Añade un método llamado resumen que devuelva una cadena con un resumen del libro. 
// Ej: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967."

const libro = {
    titulo: "Cien años de soledad",
    autor: "Gabriel Garcia Marquez",
    añoPublicaccion: "1967",

    resumen: function () {
        return `El libro '${this.titulo}' fue escrito por ${this.autor} en ${this.añoPublicacion}.`;
    }
}

console.log(libro.resumen())

// 4. Array de objetos
// Enunciado:
// Crea un array llamado estudiantes que contenga tres objetos.
//  Cada objeto debe representar un estudiante con las propiedades: nombre, edad, y notaFinal.
//  Luego, recorre el array e imprime el nombre y la nota final de cada estudiante.

const estudiantes = [
    {
        nombre: "iñigo",
        edad: 30,
        notaFinal: 10,
    },
    {
        nombre: "Helena",
        edad: 25,
        notaFinal: 7,
    },
    {
        nombre: "Marcos",
        edad: 8,
        notaFinal: 9,
    }
]

estudiantes.forEach(estudiante => {
    console.log(estudiante.nombre, estudiante.notaFinal);
})

// 5. Método para calcular la edad
// Enunciado:
// Crea un objeto persona con las propiedades nombre, anioNacimiento,
//  y un método llamado calcularEdad que devuelva la edad actual de la persona
// basado en el año de nacimiento.

const personas = {
    nombre: "iñigo",
    edad: 31,
    añoNacimiento: 1995,
    calcularEdad: function () {
        return new Date().getFullYear() - this.añoNacimiento;
    }
}
console.log(personas.calcularEdad())

// 6. Objeto Coche
// Enunciado:
// Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual.
//  Añade un método acelerar que incremente la velocidad actual en 10 unidades
//  y otro método frenar que disminuya la velocidad actual en 10 unidades.
//  Asegúrate de que la velocidad no sea negativa.

const coche = {
    marca: "Ford",
    modelo: "Kuga",
    año: 2008,
    velocidadActual: 190,

    acelerar: function () {
        return this.velocidadActual += 10;
    },

    frenar: function () {
        return this.velocidadActual - 10;
    }
}
console.log(coche.frenar());
console.log(coche.acelerar());

// 7. Recorrer un objeto
// Enunciado:
// Crea un objeto producto con las propiedades nombre, precio, cantidad.
//  Usa un ciclo for...in para imprimir todas las propiedades y sus valores.

const procuto = {
    nombre: "movil",
    precio: "1350",
    cantidad: 20
}

for (let propiedad in procuto) {
    console.log(propiedad + ": " + procuto[propiedad]);
}



// 8. Contar propiedades
// Enunciado:
// Crea un objeto animal con al menos cinco propiedades.
//  Luego, escribe una función que cuente y devuelva el número de propiedades
// que tiene el objeto.

const animal = {
    animal: "Tigre",
    raza: "bengala",
    color: "negro",
    tamaño: "grande",
    veloz: "si",


}
function contarProp(obj) {

    return Object.keys(obj).length;

}

console.log(contarProp(animal))
// 9. Objeto dentro de otro objeto
// Enunciado:
// Crea un objeto empresa que tenga las propiedades nombre y direccion.
//  La propiedad direccion debe ser otro objeto con calle, ciudad, y codigoPostal.
//  Luego, accede a las propiedades del objeto anidado e imprímelas.

const empresa = {
    nombre: "Perrrtxicos sl",
    direccion: {
        calle: "direccion 1",
        ciudad: "Sann sebastian",
        codigoPostal: 20012,
    }
}
console.log(empresa.direccion.calle)
console.log(empresa.direccion.ciudad)
console.log(empresa.direccion.codigoPostal)



// 10. Añadir métodos a objetos
// Enunciado:
// Crea un objeto cuentaBancaria con las propiedades titular, saldo.
// Añade métodos depositar y retirar que modifiquen el saldo según sea necesario.
// El método retirar debe asegurarse de que no se pueda retirar más dinero del que hay disponible.

const cuentaBancaria = {
    titular: "inigo",
    saldo: 10000,

    depositar: function(cantidad){
        this.saldo += cantidad;
    },

    retirar: function(cantidad){
        if (cantidad > this.saldo){
            console.log("no tienes suficiente dinero")
        }else{
            this.saldo -= cantidad;
        }

    }
}
cuentaBancaria.depositar(500);

cuentaBancaria.retirar(2000);
console.log(cuentaBancaria.saldo);
