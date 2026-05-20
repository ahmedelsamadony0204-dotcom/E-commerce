import React, { useContext, useEffect } from 'react'
import img from "../../assets/img/freshcart-logo.jpg"
import { NavLink, useNavigate } from "react-router-dom"
import { userContext } from '../../context/userContext'
import { CartContext } from '../../context/cartContext'
import {Helmet} from "react-helmet";
export default function Navbar() {
  let{getProductToCart}=useContext(CartContext)
  let{cartNumber}=useContext(CartContext)
  let{isLogin,setLogin}=useContext(userContext)
  let navigate=useNavigate()

  function logOut(){
    localStorage.removeItem("userToken")
    setLogin(null)
    navigate("/login")


   

  }
async function getProduct(){
    await getProductToCart()
  }
  useEffect(()=>{
    getProduct()
  })

  return (
    <nav className='bg-slate-300'>
      <div className='flex flex-col lg:flex-row justify-between'>
          
        
        <ul className='flex flex-col lg:flex-row  '>
          <img src={img} width={50} />
          {isLogin?<>
          <li className='px-2 py-2'><NavLink to={""}>Home</NavLink></li>
          <li className='px-2 py-2'><NavLink to={"/brands"}>Brands</NavLink></li>
          <li className='px-2 py-2'><NavLink to={"/carts"}>Carts<span className="bg-red-600  mb-3 text-warning text-xs font-medium px-1.5 py-0.5 rounded">{cartNumber}</span></NavLink></li>
          </>:null}
          
            
        </ul>

        <ul className='flex flex-col lg:flex-row'>
          {!isLogin?<> <li className='px-2 py-2'><NavLink to={"/Login"}>Login</NavLink></li>
          <li className='px-2 py-2'><NavLink to={"/Register"}>Register</NavLink></li>
          <li className='px-2 py-2'>
            <i className='fab fa-facebook'></i>
            <i className='fab fa-youtube'></i>
            <i className='fab fa-instagram'></i>
          </li></>: <li className='py-2'><button className='cursor-pointer' onClick={()=>{logOut()}}>logOut</button></li>}
         
         
        </ul>

      </div>

    </nav>
  )
}
