//Variable global de la lista de productos ----------------------------------------------------

const productosGlobales = [ 
            { id: 1, img: "./multimedia/imagenes/img-vinilos/GULP-VINILO.png", name: "Gulp (Remasterizado)", description:"Patricio Rey y sus Redonditos de Ricota", precio: 65000 },
            { id: 2, img: "./multimedia/imagenes/img-vinilos/nino-bravo-la-casa-azul-en-libertad-10-vinilo.png", name: "En Libertad (Edición 10° Aniversario)", description:"Nino Bravo y La Casa Azul", precio: 77000 },
            { id: 3, img: "./multimedia/imagenes/img-vinilos/Olivia-Rodrigo-Sour-Edicion-Limitada.png", name: "Guts (Edición Spilled)", description:"Olivia Rodrigo", precio: 144000 },
            { id: 4, img: "./multimedia/imagenes/img-vinilos/seru-giran-argentino.png", name: "Rock Argentino", description:"Seru Giran", precio: 39990 },
            { id: 5, img: "./multimedia/imagenes/img-vinilos/the-talking-heads-vinilo.png", name: "Stop Making Sense", description:"The Talking Heads", precio: 138000},
            { id: 6, img: "./multimedia/imagenes/img-vinilos/Appettite_for_destruction_limited_edition_lp_red2.png", name: "Apettite for Destruction", description:"Guns N' Roses", precio: 140000},
         ];

let listaDeProductosEnElCarrito = cargarCarritoDeStorage();

// variables para la creacion de la solapa del carrito de compras
const btnCarrito = document.getElementById("btn-carrito");
const dropdown = document.getElementById("carrito-dropdown");


//creacion de cards de productos---------------------------------------------------

function copiaListaProductos(lista) {
    return [...lista];
};

function insertarProductos() {
    const listaProductos = copiaListaProductos(productosGlobales);
    
    const contenedorProductos = document.querySelector("#productos .contenedor--productos");
    console.log(contenedorProductos);

    for (let contador = 0; contador < listaProductos.length; contador++) {
        const productoActual = listaProductos[contador];

        //creamos el elemento article html de nuestra card
        const nuevoElemento = document.createElement("article");
        //le creamos un elemento clase para sus clases de css
        nuevoElemento.className = "card-producto";
        //creamos el contenido del elemento
        nuevoElemento.innerHTML = `
            <img src="${productoActual.img}">
            <p>${productoActual.name}</p>
            <p>${productoActual.description}</p>
            <h3>${productoActual.precio.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</h3>
            
            <button
                data-id = "${productoActual.id}">Agregar al carrito</button>
        `
        //insetertamos el elemento nuevo en el html
        contenedorProductos.appendChild(nuevoElemento);
    }

}


//funcion para buscar producto en la lista del carrito

function buscar_EnLista_(id, lista) {
    //console.log(id, lista);
    for (const producto of lista) {
        if (producto.id === id) {
            console.log("Encontrado", producto.id); 
            return id; //si lo encuentra retorna su id
        }
    }
    return -1; //si no lo ecneutra retorna -1 ya que es 
               // un numero que no esta en el indice ya que el contador empieza desde 0
}


//funcion que se utiliza, en caso de que el producto no este en el carrito, 
//es decir, buscar_EnLista_ retorno -1

function buscarProductoConId_deLista_(id, lista) {

        for (let indice = 0; indice < lista.length; indice++) {
            if (lista[indice].id === id) {
                console.log(lista[indice]);
                return lista [indice]
            }
        }
}

//funcion para insertar el producto en nuestor HTML

function insertarProducto_enHTML(productoAInsertar) { //TENGO QUE CREAR UNA SECCION PARA MI CARRITO EN MI HTML
    console.log(productoAInsertar);
    //obtener el contenedor ul
    const listaCarrito = document.querySelector(".productos--carrito"); 
    //verificamos
    //console.log(listaCarrito);
    //crear el elemento li
    const productoItem = document.createElement("div");

    const nombreDelVinilo = document.createElement("span");
    nombreDelVinilo.textContent = `${productoAInsertar.name}`;

    const precioDelVinilo = document.createElement("span");
    precioDelVinilo.textContent = `${productoAInsertar.precio.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}`;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "✕";
    btnEliminar.className = "boton-eliminar-X";

    //agregar las clases
    productoItem.className = "item";
    productoItem.dataset.id = productoAInsertar.id;
    
    //armar el producto
    productoItem.appendChild(nombreDelVinilo);
    productoItem.appendChild(precioDelVinilo);
    productoItem.appendChild(btnEliminar);

    //insertar en el carrito
    listaCarrito.appendChild(productoItem);
}

// Funcion qie elimina el producto del carrito-------------------------------------------------------
function eliminarProductoDelCarrito(evento) {
    evento.stopPropagation(); //hace que mi evento solo se cierre si toco afuera y no si aprieto en la X

    const boton = evento.target.closest(".boton-eliminar-X");
    if (!boton) return;                           //! es para negar... si no toca el boton no se sale (chatGPT)

    const item = boton.closest(".item"); //
    const idProducto = parseInt(item.dataset.id);

    item.remove(); //se usa esta funcion ya que removeItem vacia el carrito completo 

    listaDeProductosEnElCarrito = listaDeProductosEnElCarrito.filter(
        producto => producto.id !== idProducto
    );

    guardarCarritoEnStorage(listaDeProductosEnElCarrito);
    actualizarContador();
    }


//función que me actuaoliza el numerito del contador del carrito-------------------------------------
function actualizarContador() {
    //obtener el contenedor del número
    const contenedorNumero = document.querySelector(".carrito-wrapper .contador");
    //verificamos
    console.log(contenedorNumero);
    //usamos la cantidad de productos de la lista
    contenedorNumero.textContent = listaDeProductosEnElCarrito.length;
}

//función para cargar datos desde el local Storage------------------------------------
function cargarCarritoDeStorage() {
    const carritoJSON = localStorage.getItem("listaCarrito");
    if (carritoJSON) {
        return JSON.parse(carritoJSON);
    }
    else {
        return [];
    }
}

function mostrarCarritoInicial() { //actualiza el conteo de los productos de mi carrito
  listaDeProductosEnElCarrito.forEach(producto => { //funcion flecha que da chatgpt
    insertarProducto_enHTML(producto);
  });
  actualizarContador();
}

mostrarCarritoInicial();
/*
//función para vaciar el carrito en la página - 
//no puedo usarlo porque esto elimina la totalidad y yo lo saco con eliminarProductoDelCarrito
function vaciarCarrito() {
    const listaCarrito = document.querySelector(".productos--carrito");
    listaCarrito.innerHTML = "<p>El carrito está vacío</p>";
}
*/

//función para guardar datos en Local Storage
function guardarCarritoEnStorage(lista) {
    const carritoJSON = JSON.stringify(lista);
    localStorage.setItem("listaCarrito", carritoJSON);
    console.log("producto en Storage");
}

// agregarAlCarrito que recibe los datos para enviar al evento click--------------------------------
function agregarAlCarrito(datosDelEvento) {
    //console.log(datosDelEvento.target.tagName);
    if (datosDelEvento.target.tagName === "BUTTON") {
        //guardamos el id en idProducto como un numero porque el sistema te lo trae como un string
        const idProducto = parseInt(datosDelEvento.target.dataset.id);
        
        //buscamos que el numero coincida con el id de alguno de los productos de la lista que ya esta en el carrito  
        const idEncontrado = buscar_EnLista_(idProducto, listaDeProductosEnElCarrito) //listaproductocarrito no se hizo todavia
        console.log ("encontrado: ", idEncontrado );
    
        //si el idEncontrado es igual a -1 se puede agregar al carrito...
        if (idEncontrado === -1) {
            const productoEncontrado = buscarProductoConId_deLista_(idProducto, copiaListaProductos(productosGlobales)) //no se si me va a servir copia lista de ultima utilo el productos globales pero estaria mal
            console.log(productoEncontrado);

            //agregamos a la lista de productos del carrito el nuevo producto
            listaDeProductosEnElCarrito.push(productoEncontrado); //listaproductocarrito no se hizo todavia - ya lo hice no se si esta bien
            //console.log("agregar a lista de carrito");
            //console.log(listaDeProductosEnElCarrito);

            //insertar producto en el HTML
            insertarProducto_enHTML(productoEncontrado);

            //actualizar el contador de productos del carrito
            actualizarContador(); 

            //agregar producto al storage
            guardarCarritoEnStorage(listaDeProductosEnElCarrito); // no esta todavia
        }
    }
}


//--------------------------------------------------------------------
insertarProductos(); // para hacerlo funcionar

//listeners del carrito----------------------------------------------------------------------

const contenedorProductos = document.querySelector ("#productos .contenedor--productos")

contenedorProductos.addEventListener("click", agregarAlCarrito);


const contenedorCarrito = document.querySelector(".productos--carrito");

contenedorCarrito.addEventListener("click", eliminarProductoDelCarrito);


btnCarrito.addEventListener("click", (e) => {
  e.preventDefault();
  dropdown.classList.toggle("activo");
});

// cerrar al hacer click afuera
document.addEventListener("click", (e) => {
  if (!e.target.closest(".carrito-wrapper")) {
    dropdown.classList.remove("activo");
  }
});
