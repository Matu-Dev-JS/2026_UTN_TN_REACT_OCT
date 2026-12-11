import { collection, getDocs } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { db } from '../config/firebase'

export default function ProductsFirebaseScreen() {

    /* 
    Cargar lista de productos de firestore 
    Mostrarlos en pantalla
    */

    //Donde guardaremos los productos una vez los tengamos
    const [productos, setProductos] = useState(null)

    //Marcar si la app esta cargando el listado o no
    const [loading, setLoading] = useState(false)

    async function cargarProductos() {
        //Buscar en firestore la lista de productos

        //Comienza el algoritmo de carga de productos
        setLoading(true)

        //Collection permite buscar cierta coleccion por su nombre en la DB
        const ref_coleccion_productos = collection(db, "productos")
        //getDocs nos permite obtener un listado de documentos de una cierta coleccion
        const snapshot = await getDocs(ref_coleccion_productos)
        const lista_productos = snapshot.docs.map(
            (documento) => {
                return {
                    id: documento.id,
                    ...documento.data()
                }
            }
        )

        setProductos(lista_productos)
        setLoading(false)

    }

    /* 
    useEffect controla la recarga de una funcionalidad
     */
    useEffect(
        () => { //Efecto
            cargarProductos()
        },
        []//Dedependencias: Si esta vacio significa que solo se ejecuta una vez
    )
    return (
        <div>
            <h1>Listado de productos: </h1>
            <div>
                {
                    (loading || !productos)
                        ? <span>Cargando...</span>
                        : productos.map(producto => {
                            return (
                                <div key={producto.id}>
                                    <h2>{producto.titulo}</h2>
                                    <p>{producto.descripcion}</p>
                                    <p>Precio: ${producto.precio} ARS</p>
                                    <span>Categoria: {producto.categoria}</span>
                                    <hr />
                                </div>
                            )
                        })
                }
            </div>
        </div>
    )
}
