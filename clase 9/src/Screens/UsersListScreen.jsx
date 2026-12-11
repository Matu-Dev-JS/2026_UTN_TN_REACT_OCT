import React, { useState } from 'react'

export default function UsersListScreen() {

    const [userEditing, setUserEditing] = useState(null)



    const [users, setUsers] = useState([
        {
            id: 1,
            nombre: 'pepe',
            dni: 11222333,
            edad: 23
        },
        {
            id: 2,
            nombre: 'maria',
            dni: 21321321,
            edad: 60
        }
    ])

    function agregarUsuario (nombre, dni, edad){
        const nuevo_usuario = {
            nombre: nombre,
            dni: dni,
            edad: edad,
            id: users.length + 1
        }

        setUsers([...users, nuevo_usuario])
    }

     function enviarAltaUsuario(event){
        event.preventDefault()

        const form = event.target
        
        const nombre = form.nombre.value
        const dni = form.dni.value
        const edad = form.edad.value
        agregarUsuario(nombre, dni, edad)
    }

    /* 
    - Renderizar en la tabla siguiendo el ejemplo comentado la lista de usuarios que proviene del estado users
    - Crear la funcion enviarFormularioAltaUsuario que capture los datos del formulario y cargue esos datos en el estado de usuarios
    - Crear la funcion eliminarUsuarioPorId(id) que elimine del estado de usuarios el usuario por su ID


    - Crear la funcion activarModoActualizar, que guardara en estado de usuarios que el usuario recibido por id tendra una nueva propiedad llamada actualizando: true
        Al renderizar la lista si actualizando es true debera mostrar en vez del boton "Actualizar" el boton "confirmar"
        Y a su vez la fila se transformara en un formulario con cada valor de la fila como valor editable
        
    - Crear la funcion actualizarUsuario(id, nombre, edad, dni) que actualizara un cierto usuario del estado de usuarios
    - Crear la funcion confirmarActualizarUsuario que va a conectarse con el envio del formulario de actualizacion y capturara los datos y los guardara en el estado para ese usuario en particular.
    */

    function activarModoActualizar (user_id){
        /* 
        Busco al usuario que se activo el modo edicion y lo guardo en el estado userEditing
        */
        for(const user of users){
            if(user.id === user_id){
                setUserEditing({id: user.id, values: {nombre: user.nombre, dni: user.dni, edad: user.edad}})
            }
        }
    }

    function eliminarUsuarioPorId(){
        
    }


    function actualizarCampoEditableUsuario (evento){
        /* 
        Cada vez que el usuario modifique algun input de edicion se dispara esta funcion y sincroniza que el valor del input renderizado sea el valor del estado userEditing
        */
        const campo = evento.target
        const nombre_campo = campo.name
        const valor_campo = campo.value
        setUserEditing(
            {...userEditing, values: {...userEditing.values, [nombre_campo]: valor_campo}}
        )
    }

    function confirmarUsuarioEditado (){
        /* 
        Al confirmar guardamos al userEditing como usuario en la lista de usuarios, lo buscamos por id y actualizamos sus campos
        */
        const cloned_users = [...users]
        for(const user of cloned_users){
            if(user.id === userEditing.id){
                user.dni = userEditing.values.dni
                user.nombre = userEditing.values.nombre
                user.edad = userEditing.values.edad
            }
        }
        setUsers(cloned_users)
        setUserEditing(null)
    }

    function cancelarModoEdicion (){
        /* 
        Al cancelar se elimina el userEditing (dejando la tabla como estaba originalmente)
        */
        setUserEditing(null)
    }
    
    return (
        <div>

            <h1>Tabla de usuarios</h1>
            <table >
                <thead> 
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>DNI</th>
                        <th>Edad</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user) =>{
                            return (
                                <tr key={user.id}>
                                    {
                                            userEditing && userEditing.id === user.id
                                            ? <>
                                                <td>
                                                    <input type="text" value={user.id} readOnly={true}/>
                                                </td>
                                                <td>
                                                    <input value={userEditing.values.nombre} name='nombre' id={'nombre'} onChange={actualizarCampoEditableUsuario}/>
                                                </td>
                                                <td>
                                                    <input value={userEditing.values.dni} type="number" name="dni" id="dni"  onChange={actualizarCampoEditableUsuario}/>
                                                </td>
                                                <td>
                                                    <input value={userEditing.values.edad} type="number" name="edad" id="edad"  onChange={actualizarCampoEditableUsuario}/>
                                                </td>
                                                <td>
                                                    <button onClick={confirmarUsuarioEditado}>Confirmar</button>
                                                    <button onClick={cancelarModoEdicion}>Cancelar</button>
                                                </td>
                                            </>
                                            : 
                                            <>
                                                <td> #{user.id}</td>
                                                <td>{user.nombre}</td>
                                                <td>{user.dni}</td>
                                                <td>{user.edad}</td>
                                                <td>
                                                    <button onClick={() => activarModoActualizar(user.id)} >Editar</button>
                                                    <button onClick={() => eliminarUsuarioPorId(user.id)} >eliminar</button>
                                                </td>
                                            </>
                                    }
                                    
                            
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
            
            <h2>Alta de usuario</h2>
            <form onSubmit={enviarAltaUsuario}>
                <div>
                    <label htmlFor="nombre">Nombre:</label>
                    <input type="text" name='nombre' id='nombre' />
                </div>
                <div>
                    <label htmlFor="dni">DNI:</label>
                    <input type="number" name="dni" id="dni" />
                </div>
                <div>
                    <label htmlFor='edad'>Edad:</label>
                    <input type="number" name="edad" id="edad" />
                </div>
                <button type='submit'>Dar de alta</button>
            </form>
        </div>
    )
}
