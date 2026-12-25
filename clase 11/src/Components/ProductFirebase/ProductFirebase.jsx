import React from 'react'
import { Link } from 'react-router'

export default function ProductFirebase({producto, handleClickEliminarProductoPorId}) {

    return (
        <div>
            <h2>{producto.titulo}</h2>
            <p>{producto.descripcion}</p>
            <p>Precio: ${producto.precio} ARS</p>
            <span>Categoria: {producto.categoria}</span>
            {
                producto.eliminar_cargando
                ? <span>Eliminado...</span>
                : <button onClick={() => handleClickEliminarProductoPorId(producto.id)}>Eliminar</button>
            }
            <Link to={'/producto/' + producto.id}>Ver detalle</Link>
            
            <hr />
        </div>
    )
}
