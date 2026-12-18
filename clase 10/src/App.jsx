

import { Route, Routes } from 'react-router'
import Usuarios from './Components/Usuarios/Usuarios'
import HomeScreen from './Screens/HomeScreen'
import LoginScreen from './Screens/LoginScreen'
import ProductDetailScreen from './Screens/ProductDetailScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import UsersListScreen from './Screens/UsersListScreen'
import './index.css'
import ProductsFirebaseScreen from './Screens/ProductsFirebaseScreen'
import ProductoDetalleFirebaseScreen from './Screens/ProductoDetalleFirebaseScreen'

export default function App() {


  return (

    <Routes>
      <Route 
        path='/' 
        element={<HomeScreen/>}
      /> 
      <Route 
        path='/login'
        element={<LoginScreen/>}
      />
      <Route 
        path='/product/:product_id'
        element={<ProductDetailScreen/>}
      />
      <Route
        path='/users'
        element={<UsersListScreen/>}
      />

      {/* Configuramos una pestaña 404 por si algun usuario entra a una direccion no creada */}
      <Route
        path='/*'
        element={<NotFoundScreen/>}
      />

      <Route 
        path='/productos'
        element={<ProductsFirebaseScreen/>}
      />

      <Route 
        path='/producto/:producto_id'
        element={<ProductoDetalleFirebaseScreen/>}
      />
    </Routes>

  )
}
