import React, { useContext } from 'react'
import { ThemeContext } from '../Context/ThemeContext'

export default function LoginScreen() {
    const {toggleTheme, mode} = useContext(ThemeContext)
    console.log(mode)
    return (
        <div>
            <h1>Iniciar sesion</h1>
            <div>
                <button onClick={toggleTheme}>Cambiar a modo {mode === 'dark' ? 'claro' : 'oscuro'} </button>
            </div>
        </div>
    )
}
