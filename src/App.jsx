import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.scss'
import Login from "./component/Login/Login"
import Brands from "./component/Brands/Brands"
import Carts from "./component/Carts/Carts"
import Product from "./component/Product/Product"
import Register from "./component/Register/Register"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from "./component/Layout/Layout"
import Navbar from "./component/Navbar/Navbar"
import Notfound from "./component/Notfound/Notfound"
import UserContextProvider from './context/userContext'
import ProtectedRoute from './component/protectedRoute/protectedRoute'
import ProductDetails from './component/ProductDetails/ProductDetails'
import CartContextProvider from './context/cartContext'
import toast, { Toaster } from 'react-hot-toast';
import {QueryClient} from "@tanstack/react-query"
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Checkout from './component/checkout/checkout'
import Allorders from './component/Allorders/Allorders'
import {Helmet} from "react-helmet";
import { Offline, Online } from "react-detect-offline";
let query= new QueryClient()
function App() {
  let routes=createBrowserRouter([
    {path:"",element:<Layout/>,children:[
      {index:true,element:<ProtectedRoute><Product/></ProtectedRoute>},
      {path:"register",element:<Register/>},
      {path:"brands",element:<ProtectedRoute><Brands/></ProtectedRoute> },
      {path:"login",element:<Login/>},
      {path:"carts",element:<ProtectedRoute><Carts/></ProtectedRoute> },
      {path:"allorders",element:<ProtectedRoute><Allorders/></ProtectedRoute> },
      {path:"checkout/:cartId",element:<ProtectedRoute><Checkout/></ProtectedRoute> },
      {path:"productDetails/:id/:category",element:<ProtectedRoute><ProductDetails/></ProtectedRoute> },
      {path:"Navbar",element:<Navbar/>},
      {path:"*",element:<Notfound/>},

    ]}
  ])

  return (
    <>
    
    <UserContextProvider>
      <CartContextProvider>
        <QueryClientProvider client={query}>
          <ReactQueryDevtools> </ReactQueryDevtools>
          <RouterProvider router={routes}></RouterProvider>
          <Offline>
             <div className='bg-yellow-200 fixed bottom-4 start-4 rounded-md p-2'>
                Only shown offline (surprise!)
            </div>

          </Offline>
        </QueryClientProvider>
         <Toaster/>
      </CartContextProvider>
    </UserContextProvider>
  

    </>
  )
}

export default App
