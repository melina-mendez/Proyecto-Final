console.log("Clase 9");
console.log("Ejercicio 1 ");

let numero1 = prompt("Ingrese un numero:"); //el prompt te abre una ventana emergente (un pop up) en la pagina con un texto
let numero2 = prompt("Ingrese otro numero:");

isNaN(numero1);
isNaN(numero2);

numero1 = parseFloat(numero1); //lo convierte en un numero flotante. Dif al numero INt (numero entero)
numero2 = parseFloat(numero2); //convierte al numero2 en numero flotante que permiten amplios valores

//Suma
console.log ("La Suma es:" + (numero1 + numero2)); //el primer + sirve para concatenar porque junta un string con un num

//Resta
console.log ("La Resta es:" + (numero1- numero2)); //console.log sirve para mostrar msj, valores de variables y  
                                                   //el flujo del código en la consola del navegador

//Multiplicacion
console.log("La Multiplicacion es:" + (numero1 * numero2));

//Division
console.log ("La Division es:" + (numero1 / numero2));

//Modulo
console.log ("EL Modulo es:" + (numero1 % numero2));

//Ejercicio 2

let nombre = prompt ("Ingrese su nombre:");
let edad = prompt ("Ingrese su edad:");

isNaN (edad);

edad = parseInt(edad);

console.log ("Bienvenido/a " + (nombre) + ", su edad es " + (edad) + " anios");

//////////////////////////////////////////////////////////////////////////////////////////////////////

//Clase 10
//Ejercicio 1

let nombre2 = "melina" ;  
let correo = "melina@gmail.com"; 
let mensaje = "eres hermoso tal y como eres, Coraje";

if (nombre2 !== "" && correo !== "" && mensaje !== "") { //le marcamos que mientras sea diferente a vacio va a estar completo
                                                         // y le marcamos == para que si es 0 no lo convierta en ""
    console.log ("Formulario completo. Listo para enviar.")
} else {
    console.log ("Faltan completar campos obligatorios")
}

//Ejercicio 2

const listaDiscos = ["OliviaRodrigo-Guts", 
                         "SeruGiran-RockArgentino", 
                         "LosRedondos-Gulp", 
                         "EnLibertad-NinoBravo",   
                         "ApettiteFor Destruction-GunNRoses"
                        ]

let contador = 1;

for (const disco of listaDiscos) {
    
    alert (contador++ + "-" + disco);
}
    console.log("Lista de productos mostrada correctamente.");

///////////////////////////////////////////////////////////////////////////////////

//Clase 11

//Ejercicio 1
/*
function sumar_y_(num1, num2) { //esta mal porque necesita devollver un valor que puede utilizarse despues no es una accion
    let suma = num1 + num2;
}
*/
/*
function sumar_y_(num1, num2) {
    return num1 + num2;
}

function restar_y_(num1, num2) {
    return num1 - num2;
}

function multiplicar_y_(num1, num2) {
    return num1 * num2;
}

function dividir_y_(num1, num2) {

    if (num1 == 0 && num2 == 0) {
        console.log("Ingrese un numero distinto a 0")
    } else {
        return num1 - num2;
    }
}
*/
//console.log(sumar_y_(num1, num2));
//console.log(restar_y_(num1, num2));
//console.log(multiplicar_y_(num1, num2));
//console.log(dividir_y_(num1, num2));

//Ejercicio 2

//1
function generarProductos() {

    const productos = [ //2- array productos
            { id: 1, name: "Gulp", description:"Patricio Rey y sus Redonditos de Ricota - Remasterizado", precio: 65000 },
            { id: 2, name: "En Libertad", description:"Nino Bravo y La Casa Azul - Edición 10° Aniversario", precio: 77000 },
            { id: 3, name: "Guts", description:"Olivia Rodrigo - Edición Spilled", precio: 144000 },
            { id: 4, name: "Rock Argentino", description:"Seru Giran", precio: 39990 },
            { id: 5, name: "Stop Making Sense", description:"The Talking Heads", precio: 138000},
         ] 
   return productos //3- retorna el array
}

//  4- Guardamos el producto generado en una variable nueva y recorremos cada producto mostrando solamente
// el id, el nombre y el precio dentro de un bucle
const productoGuardado1 = generarProductos();//generacion de variable nueva

function nuevaListaDeProductosDe_ConTitulo_(listaDeProductos, tituloDeLista) {//no retorna porque lo queres ver en consola 
                                                                              //namas

    console.log (`\n---${tituloDeLista}---`); //es como hacer console.log("******" + tituloDeLista + "******")
                //lo de abajo se llama desesctructuracion
    for (const {id, name, precio} of listaDeProductos) {//es igual a listaDeProductos.foreach... pero es funcion flecha
        // se puede hacer for (const producto of listaDeProductos) que te trae toda la lista en una nueva const llamada 
        //producto, y ahi solo deberiamos hacer 3 console.log para mostrar id, producto, precio ej console.log (producto.id)
        console.log (`ID: ${id} | Producto: ${name} | Precio: $${precio.toFixed(2)}`);
                                                                          //funcion para redondear con dos decimales
    }
};

// nuevaListaDeProductosDe_ConTitulo_(productoGuardado1, "Catalogo Base"); //hago que funcione el function 

//5- Creamos un objeto llamado productoNuevoOferta

function productoNuevoEnOferta(idOferta, nameOferta, descripcionOferta, precioOferta) {
    const productoEnOferta = { id: idOferta,
                               name: nameOferta,
                               descripcion: descripcionOferta,
                               precio: precioOferta,
                             };
    return productoEnOferta;
};

productoNuevoEnOferta(6, "Apettite for Destruction", "Guns N' Roses - Red Limited Edition", 140000);
const productoOferta = productoNuevoEnOferta(6, "Apettite for Destruction", "Guns N' Roses - Red Limited Edition", 140000);

//6- Usamos el Spread Operator (...) creamos un nuevo array que contenga la lista original + el producto oferta

function catalogo_ActualizadoCon_(catalogoOriginal, productoNuevoDeOferta) {
    const catalogoActualizado = [...catalogoOriginal, productoNuevoDeOferta];
    return (catalogoActualizado)
};

catalogo_ActualizadoCon_(productoGuardado1, productoOferta);

const catalogoActualizado = catalogo_ActualizadoCon_(productoGuardado1, productoOferta); //para que no quede tan largo 

nuevaListaDeProductosDe_ConTitulo_(catalogoActualizado, "Catalogo con Oferta");


//DOM - Document Object Model

const edadInput = document.getElementById('edadImput');   //estamos llamando valores de HTML a traves de su id
const validarBtn = document.getElementById('validarBtn'); //y poniendolos en una var
const mensajeValidacion =document.getElementById('mensajeValidacion');//usamos los id, class, type y los 
                                                                      //llamamos como si fuera CSS

//2- validamos una funcion para la validacion de los valores
function validarEdad() {
    //obtiene el valor del imput anterior y lo convierte en un numero entero
    //el operador + o parseInt() son buenas opciones
    const edad = parseInt(edadInput.value); //extraemos el valor de ese input con .value
                                            //lo trae como string, por eso utilizamos parseInt()
                                            //para convertirlo a num entero 
}

//Implementamos la logica condicional (if/ else if /else)

    if (isNaN(edad) || edad <= 0 ) { //si edad no es un numero o si es menor o igual a 0
         mensajeValidacion.textContent = '⚠️ Por favor, ingresa una edad válida.';
        mensajeValidacion.style.color = '#ff8800'; // Naranja/Amarillo para advertencia
    } else if (edad >= 18) {
        //Expresión verdadera
        mensajeValidacion.textContent = '✅ ¡Edad Válida! Puedes acceder.';
        mensajeValidacion.style.color = 'green';
    } else {
        //Expresión falsa
        mensajeValidacion.textContent = '❌ Acceso Denegado. Debes tener 18 años o más.';
        mensajeValidacion.style.color = 'red';
    }

//Como pasar nuestro codigo HTML a Js




