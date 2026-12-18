
import ProductFirebase from '../Components/ProductFirebase/ProductFirebase'
import useProductsFirebase from '../hooks/useProductsFirebase'

/* 
CRUD = Create, Read, Update y Delete

- Dar de alta un producto
- Poder buscar un producto por ID (React router)
- Eliminar productos

*/

export default function ProductsFirebaseScreen() {
    const {productos, loading, enviarFormularioCrearProducto, handleClickEliminarProductoPorId, loadingCrear} = useProductsFirebase()
    return (
        <div>
            <h1>Alta de productos</h1>
            <form onSubmit={enviarFormularioCrearProducto}>
                <div>
                    <label htmlFor="titulo">Titulo del producto:</label>
                    <input type="text" id='titulo' name='titulo' />
                </div>
                <div>
                    <label htmlFor="precio">Precio del producto:</label>
                    <input type="number" id='precio' name='precio'/>
                </div>
                <div>
                    <label htmlFor="categoria">Categoria del producto:</label>
                    <input type="text" id='categoria' name='categoria' />
                </div>
                <div>
                    <label htmlFor="descripcion">Descripcion del producto:</label>
                    <textarea name="descripcion" id="descripcion"></textarea>
                </div>
                {
                    loadingCrear
                    ? <span>Cargando...</span>
                    : <button type='submit'>Cargar producto</button>
                }
                
            </form>
            <h1>Listado de productos: </h1>
            <div>
                {
                    (loading || !productos)
                    ? <span>Cargando...</span>
                    : productos.map(producto => {
                        return (
                            <ProductFirebase producto={producto} key={producto.id} handleClickEliminarProductoPorId={handleClickEliminarProductoPorId}/>
                        )
                    })
                }
            </div>
        </div>
    )
}
