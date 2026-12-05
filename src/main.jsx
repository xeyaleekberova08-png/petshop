import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './layouts/Header/header.css'
import './components/Home/home.css'
import './index.css'
import './components/Cart/cart.css'
import { store } from './redux/store.js'
import { Provider } from 'react-redux'
import { AuthProvider } from './context/AuthContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { LangProvider } from './context/LangContext.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Provider store={store}>
            <BrowserRouter>
                <AuthProvider>
                    <ThemeProvider>
                        <LangProvider>
                            <App />
                        </LangProvider>
                    </ThemeProvider>
                </AuthProvider>
            </BrowserRouter>
        </Provider>
    </StrictMode>
)