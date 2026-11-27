import React from 'react'
import { Link } from 'react-router'

export default function HomeScreen() {

  const products = [
    {
      id: 1,
      title: 'tv samsung 50"',
      price: 100
    },
    {
      id: 2,
      title: 'tv samsung 52"',
      price: 120
    },
    {
      id: 3,
      title: 'tv samsung 72"',
      price: 200
    }
  ]
  return (
    <div>
        <h1>Pantalla de bienvenida</h1>

        <a href="/login">Ir a login</a>
        <br/>
        <Link to={'/login'}>Ir a login (Sin recargar)</Link>

        <h2>Listado de productos</h2>
        <div>
          {
            products.map((product) => {
              return (
                <Link to={'/product/' + product.id} key={product.id}>
                  <span>ID: #{product.id}</span>
                  <h2>{product.title}</h2>
                  <span>Precio: ${product.price}</span>
                  <hr/>
                </Link>
              )
            })
          }
        </div>
    </div>
  )
}
//REACT = Next.js, Remix, Preact, React native