import { createContext, useState } from "react"


//Referencia del contexto
export const ThemeContext = createContext()


//Proveedor de contexto
export const ThemeContextProvider = ({children}) => {
    const [mode, setMode] = useState('dark')
    function toggleTheme (){
        setMode(mode === 'dark' ? 'light' : 'dark')
    }

    //Datos que provee el contexto
    const providerValues = {
        mode: mode,
        toggleTheme: toggleTheme
    }

    console.log("Me ejecuto")

    return (
        <ThemeContext.Provider value={providerValues}>
            {children}
        </ThemeContext.Provider>
    )
}