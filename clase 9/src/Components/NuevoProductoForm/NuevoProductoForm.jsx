import React from 'react'

export default function NuevoProductoForm({agregarProducto}) {
    /* 
    Al cargar un nuevo producto debemos mostrarlo en consola
    */

    function enviarAltaProducto(event){
        //Por defecto el evento submit recarga la pagina
        //Con preventDefault sobre el event prevenimos el comportamiento por defecto
        event.preventDefault()
        console.log("Se esta creando un producto!")

        //Se quien activo la funcion (el formulario)
        const formulario = event.target
        const nombre = formulario.nombre.value
        const precio = formulario.precio.value
        agregarProducto(nombre, precio)
    }

    return (
        <div>
            <h1>Alta de productos </h1>
            <form onSubmit={enviarAltaProducto}>
                <div>
                    <label htmlFor="nombre">Nombre del producto:</label>
                    <input type="text" id='nombre' name='nombre' />
                </div>
                <div>
                    <label htmlFor="precio">Precio del producto:</label>
                    <input type="number" id='precio' name='precio'/>
                </div>
                <button type='submit'>Cargar producto</button>
            </form>
        </div>
    )
}
