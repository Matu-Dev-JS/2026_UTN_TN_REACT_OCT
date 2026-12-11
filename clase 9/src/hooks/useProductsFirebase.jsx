import { collection, getDocs } from "firebase/firestore"
import { db } from "../config/firebase"
import { useEffect, useState } from "react"


export default function useProductsFirebase() {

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

    return {
        productos,
        loading
    }
}