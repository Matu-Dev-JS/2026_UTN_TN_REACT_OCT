import React from 'react'
import { Link } from 'react-router'

export default function NotFoundScreen() {
  return (
    <div>
        <h1>Pagina no encontrada</h1>
        <Link to={'/'}>Volver al inicio</Link>
    </div>
  )
}
