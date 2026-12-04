import React, { useState } from 'react'

export default function UsersListScreen() {

    const [users, setUsers] = useState([])

    function agregarUsuario (nombre, dni, edad){
        const nuevo_usuario = {
            nombre: nombre,
            dni: dni,
            edad: edad,
            id: users.length + 1
        }

        setUsers(...users, nuevo_usuario)
    }

    /* 
    - Renderizar en la tabla siguiendo el ejemplo comentado la lista de usuarios que proviene del estado users
    - Crear la funcion enviarFormularioAltaUsuario que capture los datos del formulario y cargue esos datos en el estado de usuarios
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
                    </tr>
                </thead>
                <tbody>
                    {/*
                    Ejemplo de un usuario de la tabla
                    <tr>
                        <td>1</td>
                        <td>pepe</td>
                        <td>11222333</td>
                        <td>23</td>
                    </tr> 
                    */}
                </tbody>
            </table>
            
            <h2>Alta de usuario</h2>
            <form>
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
