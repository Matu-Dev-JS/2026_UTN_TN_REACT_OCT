import React, { useState } from 'react'

export default function UsersListScreen() {

    const [users, setUsers] = useState([
        {
            id: 1,
            nombre: 'pepe',
            dni: 11222333,
            edad: 23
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
    */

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
                                    <td> #{user.id}</td>
                                    <td>{user.nombre}</td>
                                    <td>{user.dni}</td>
                                    <td>{user.edad}</td>
                                    <td>
                                        <button onClick={() => eliminarUsuarioPorId(user.id)} >eliminar</button>
                                    </td>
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
