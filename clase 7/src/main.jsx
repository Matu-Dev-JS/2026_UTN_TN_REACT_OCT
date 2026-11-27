import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
    //Esto habilita que podamos usar enrutamiento en la pagina
    <BrowserRouter>
        <App />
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
*/