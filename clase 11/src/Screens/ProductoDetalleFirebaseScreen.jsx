import React from 'react'
import useProductDetailFirebase from '../hooks/useProductDetailFirebase'
import { useParams } from 'react-router'

export default function ProductoDetalleFirebaseScreen() {
    const {producto_id} = useParams()
    const {loadingProducto, producto} = useProductDetailFirebase(producto_id)
    return (
        <div>
            
            {
                loadingProducto || !producto
                ? <span>Cargando</span>
                : <div>
                    <h1>Detalle del producto: {producto.titulo}</h1>
                    <span>Precio: ${producto.precio} ARS</span>
                </div>
            }
        </div>
    )
}
