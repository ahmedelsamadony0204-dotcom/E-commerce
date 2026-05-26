import React, { useContext, useEffect } from 'react'
import img from "../../assets/img/freshcart-logo.jpg"
import { NavLink, useNavigate } from "react-router-dom"
import { userContext } from '../../context/userContext'
import { CartContext } from '../../context/cartContext'

export default function Navbar() {

  let { getProductToCart, cartNumber } = useContext(CartContext)
  let { isLogin, setLogin } = useContext(userContext)

  let navigate = useNavigate()

  function logOut() {
    localStorage.removeItem("userToken")
    setLogin(null)
    navigate("/login")
  }

  async function getProduct() {
    await getProductToCart()
  }

  useEffect(() => {
    getProduct()
  }, [])

  return (
    <nav className='bg-slate-200 shadow-md py-3 px-4'>

      <div className='flex flex-col lg:flex-row items-center justify-between gap-4'>

        <div className='flex flex-col lg:flex-row items-center gap-4'>

          <img src={img} alt='logo' className='w-12 rounded-full' />

          {isLogin ? (
            <ul className='flex flex-col lg:flex-row items-center gap-4'>

              <li>
                <NavLink to={""}>Home</NavLink>
              </li>

              <li>
                <NavLink to={"/brands"}>Brands</NavLink>
              </li>

              <li>
                <NavLink
                  to={"/carts"}
                  className='flex items-center gap-1'
                >
                  Carts

                  <span className='bg-red-600 text-white text-xs px-2 py-1 rounded-full'>
                    {cartNumber}
                  </span>
                </NavLink>
              </li>

            </ul>
          ) : null}

        </div>

        <div className='flex flex-col lg:flex-row items-center gap-4'>

          {!isLogin ? (
            <>
              <NavLink to={"/login"}>Login</NavLink>

              <NavLink to={"/register"}>Register</NavLink>

              <div className='flex items-center gap-3 text-lg'>
                <i className='fab fa-facebook'></i>
                <i className='fab fa-youtube'></i>
                <i className='fab fa-instagram'></i>
              </div>
            </>
          ) : (
            <button
              onClick={logOut}
              className='bg-green-600 text-white px-4 py-2 rounded-lg'
            >
              Logout
            </button>
          )}

        </div>

      </div>

    </nav>
  )
}