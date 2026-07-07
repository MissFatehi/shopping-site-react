import { Children, Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import App from './App.jsx'
import Layout from './layouts/Layout.jsx'
import ProductDetail from './pages/productDetail.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children:
  [
    {index:true,
    Component:App
  },
  {
    path:"/products",
    Component: Products
  },
  {
    path:"/products/:id",
    Component: ProductDetail
  },
  {
    path:"/cart",
    Component:Cart
  }]
}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
<RouterProvider router={router}/>
</StrictMode>
)
