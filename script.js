









//Variable global de la lista de productos 

const productosGlobales = [ //2- array productos
            { id: 1, name: "Gulp", description:"Patricio Rey y sus Redonditos de Ricota - Remasterizado", precio: 65000 },
            { id: 2, name: "En Libertad", description:"Nino Bravo y La Casa Azul - Edición 10° Aniversario", precio: 77000 },
            { id: 3, name: "Guts", description:"Olivia Rodrigo - Edición Spilled", precio: 144000 },
            { id: 4, name: "Rock Argentino", description:"Seru Giran", precio: 39990 },
            { id: 5, name: "Stop Making Sense", description:"The Talking Heads", precio: 138000},
            { id: 6, name: "Apettite for Destruction", description:"Guns N' Roses - Red Limited Edition", precio: 140000},
         ];



//creacion de cards de productos

function copiaListaProductos(lista) {
    return [...lista];
};

function insertarProductos() {
    const listaProductos = copiaListaProductos (productosGlobales);
    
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
            <img src="./multimedia/imagenes/img-vinilos/GULP-VINILO.png" alt="Gulp-Patricio Rey y sus Redonditos de Ricota" >
            <p>${productoActual.name}</p>
            <p>Patricio Rey y sus Redonditos de Ricota</p>
            <h3>${productoActual.precio}</h3>
            <button>Agregar al carrito</button>
        `
        //insetertamos el elemento nuevo en el html
        contenedorProductos.appendChild(nuevoElemento);
    }

}

//insertarProductos(); para hacerlo funcionar
