import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { ThemeContextProvider } from './Context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
    //Esto habilita que podamos usar enrutamiento en la pagina
    <BrowserRouter>
        <ThemeContextProvider >
            <App />
        </ThemeContextProvider>
    </BrowserRouter>
)


/* 
React es una SPA (Single Page Aplication)
Esto significa que siempre se monta a partir de una sola pagina (index.html)
Al entrar a la pagina sea la direccion que sea siempre se cargara el index.html, a partir de este index se crea el virtual DOM (DOM adaptado para interactuar con react).
React por defecto no trae una forma de enrutar, es decir que si quiero hacer subdirecciones de pagina en React por defecto NO PUEDO
Para resolver este problema existe React-router, una libreria encargada de date elementos para manejar/implementar enrutamiento en una pagina
Que hace react-router? 
    En escencia te permite condicionar por URL que componente va a mostrarse en pagina

    pseudocodigo:
    ruta = /home
        IF(ruta == '/products' ){ return <ProductListScreen/>}
        IF(ruta == '/home' ){ return <HomeScreen/>}


EN REACT es una mala practica usar <a></a> debido a que esta ordena al navegador a solicitar nuevamente el rucurso indicado
Es decir que si hago un hipervinculo tipo <a href='/login' >Iniciar sesion</a>
El usuaro al hacer click en ese hipervinculo obligara al navegador a emitir una consulta HTTP GET a www.domain.name.com/login
Como siempre cargamos el index esto es POCO CONVENIENTE, debido a que estariamos recargando la pantalla que ya tenemos cargada
En REACT queremos evitar que el usuario recargue la pagina LO MAS POSIBLE
*/