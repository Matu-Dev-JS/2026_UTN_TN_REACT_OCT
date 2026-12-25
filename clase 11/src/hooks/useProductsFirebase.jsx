import { addDoc, collection, getDocs } from "firebase/firestore"
import { db } from "../config/firebase"
import { useEffect, useState } from "react"
import { crearProducto, eliminarProductoPorId, obtenerProductos } from "../services/productService"


export default function useProductsFirebase() {

    //Donde guardaremos los productos una vez los tengamos
    const [productos, setProductos] = useState(null)

    //Marcar si la app esta cargando el listado o no
    const [loading, setLoading] = useState(false)
    const [loadingCrear, setLoadingCrear] = useState(false)

    async function cargarProductos() {
        setLoading(true)
        
        const lista_productos = await obtenerProductos()

        setProductos(lista_productos)
        setLoading(false)
    }
    
    async function enviarFormularioCrearProducto (evento){

        evento.preventDefault()
        setLoadingCrear(true)
        const form = evento.target
        //Capturamos los datos del formulario
        const nuevo_producto = {
            titulo: form.titulo.value,
            precio: form.precio.value,
            categoria: form.categoria.value,
            descripcion: form.descripcion.value
        }
        
        //Crear producto en firestore
        await crearProducto(
            nuevo_producto.titulo,
            nuevo_producto.precio,
            nuevo_producto.descripcion,
            nuevo_producto.categoria
        )
        setLoadingCrear(false)

        //Re-cargar la lista de productos
        await cargarProductos()

        //Opcional
        form.reset()
        
    }

    async function handleClickEliminarProductoPorId (producto_id){
        const cloned_productos = [...productos]
        //Cambio el estado de lista de productos para agregar la propiedad eliminar_cargando al producto que se esta eliminando
        for(const producto of cloned_productos){
            if(producto.id === producto_id){
                producto.eliminar_cargando = true
            }
        }
        setProductos(
            cloned_productos
        )

        await eliminarProductoPorId(producto_id)
        await cargarProductos()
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
        loading,
        enviarFormularioCrearProducto,
        handleClickEliminarProductoPorId,
        loadingCrear
    }
}