import { useEffect, useState } from "react";
import { obtenerProductoPorId } from "../services/productService";

function useProductDetailFirebase (producto_id){
    const [loadingProducto, setLoadingProducto] = useState(false)
    const [producto, setProducto] = useState(null)

    async function cargarProducto (){
        setLoadingProducto(true)
        console.log("producto_Id", producto_id)
        const detalle_producto = await obtenerProductoPorId(producto_id)
        setProducto(detalle_producto)
        setLoadingProducto(false)
    }
    
    //Se carga cuando se ejecuta el hook
    useEffect(
        () => {
            console.log(producto_id)
            if(producto_id){
                cargarProducto(producto_id)
            }
        },
        [producto_id]
    )

    return {
        loadingProducto,
        producto
    }
}

export default useProductDetailFirebase