import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Products from './components/Products.jsx'
import Cart from './components/Cart.jsx'

const router = createBrowserRouter([
  {path:"/",
    Component:App
  },
  {
    path:"/products",
    Component:Products
  },
  {
    path:"/cart",
    Component:Cart
  }
])

createRoot(document.getElementById('root')).render(
<RouterProvider router={router}/>
)
