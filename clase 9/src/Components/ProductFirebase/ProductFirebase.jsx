import React from 'react'

export default function ProductFirebase({producto}) {

    return (
        <div>
            <h2>{producto.titulo}</h2>
            <p>{producto.descripcion}</p>
            <p>Precio: ${producto.precio} ARS</p>
            <span>Categoria: {producto.categoria}</span>
            <hr />
        </div>
    )
}
