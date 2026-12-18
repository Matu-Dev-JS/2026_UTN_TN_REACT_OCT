import { addDoc, collection, deleteDoc, doc, getDoc, getDocs } from "firebase/firestore"
import { db } from "../config/firebase"

//Buscar en firestore la lista de productos
const ref_coleccion_productos = collection(db, "productos")

/* 
    Cargar producto en firestore
*/
export async function crearProducto(titulo, precio, descripcion, categoria) {
    await addDoc(
        ref_coleccion_productos,
        {
            titulo: titulo,
            precio: precio,
            descripcion: descripcion,
            categoria: categoria
        }
    )
}


export async function obtenerProductos() {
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
    return lista_productos
}

export async function eliminarProductoPorId (producto_id){
    //Buscar la ref de cierto documento
    console.log(producto_id)
    const ref_producto = doc(db, 'productos', producto_id)
    await deleteDoc(
        ref_producto
    )
}

export async function obtenerProductoPorId (producto_id){
    const ref_producto = doc(db, 'productos', producto_id)
    const snapshot = await getDoc(ref_producto)

    if(snapshot.exists()){
        return {id: snapshot.id, ...snapshot.data()}
    }
    else {
        return null
    }
}