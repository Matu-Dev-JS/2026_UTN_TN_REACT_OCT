import React from 'react'
import { Link, useParams } from 'react-router'

export default function ProductDetailScreen() {

    const products = [
        {
            id: 1,
            title: 'tv samsung 50"',
            price: 100
        },
        {
            id: 2,
            title: 'tv samsung 52"',
            price: 120
        },
        {
            id: 3,
            title: 'tv samsung 72"',
            price: 200
        }
    ]
    /* useParams permite obtener como objeto los parametros de busqueda configurados en la ruta actual
    
    Osea que si estoy en /product/1 useParams devolvera {product_id: "1"}
    */
    const { product_id } = useParams()

    const product_selected = products.find((product) => {
        return Number(product.id) === Number(product_id)
    })
    if(!product_selected){
        return (
            <h1>Error, producto no enctontrado</h1>
        )
    }

    return (
        <div>
            <Link to={'/'}>Volver a productos</Link>
            <h1>Detalle de producto: {product_selected.title}</h1>
            <h2>Precio: ${product_selected.price} ARS</h2>
            <button>Agregar al carrito</button>

        </div>
    )
}
