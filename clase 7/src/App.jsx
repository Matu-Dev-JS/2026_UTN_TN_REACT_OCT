

import { Route, Routes } from 'react-router'
import Usuarios from './Components/Usuarios/Usuarios'
import HomeScreen from './Screens/HomeScreen'
import LoginScreen from './Screens/LoginScreen'
import ProductDetailScreen from './Screens/ProductDetailScreen'
import NotFoundScreen from './Screens/NotFoundScreen'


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

      {/* Configuramos una pestaña 404 por si algun usuario entra a una direccion no creada */}
      <Route
        path='/*'
        element={<NotFoundScreen/>}
      />
    </Routes>

  )
}
