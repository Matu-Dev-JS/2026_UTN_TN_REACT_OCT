import { collection, getDocs } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { db } from '../config/firebase'
import ProductFirebase from '../Components/ProductFirebase/ProductFirebase'
import useProductsFirebase from '../hooks/useProductsFirebase'

export default function ProductsFirebaseScreen() {
    const {productos, loading} = useProductsFirebase()
    return (
        <div>
            <h1>Listado de productos: </h1>
            <div>
                {
                    (loading || !productos)
                    ? <span>Cargando...</span>
                    : productos.map(producto => {
                        return (
                            <ProductFirebase producto={producto} key={producto.id}/>
                        )
                    })
                }
            </div>
        </div>
    )
}
