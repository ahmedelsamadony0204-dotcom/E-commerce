

import React, { useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'
import {Helmet} from "react-helmet";
export let CartContext=createContext()
  let headers={token:localStorage.getItem("userToken")}

export default function CartContextProvider(props) {
    const[cartNumber,setCartNumber]=useState(0)
    
    async function addProductToCart(productId){
    return   axios.post("https://ecommerce.routemisr.com/api/v1/cart",
    {
    productId:productId
    },

    {
        headers:headers
    }
).then((response)=>{
   
   return response

setCartNumber(response?.data?.numOfCartItems)
})
 .catch((err)=>err)
 }
 async function getProductToCart(){
    return   axios.get("https://ecommerce.routemisr.com/api/v1/cart",

    {
        headers:headers
    }).then((response)=>{ 
        
setCartNumber(response?.data?.numOfCartItems)
         console.log(response)
  return  response
 
})


 .catch((err)=>err)
 }
 async function updataProductInCart(productId,count){
    return   axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        {
            count:count
        },

    {
        headers:headers
    }
).then((response)=>{
     setCartNumber(response?.data?.numOfCartItems)
    return response})
 .catch((err)=>err)
 }
 
 async function deleteProductInCart(productId){
    return   axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        
    {
        headers:headers
    }
).then((response)=>{
       setCartNumber(response?.data?.numOfCartItems)
    return response})
 .catch((err)=>err)
 }

 


  return (
    <div>
        <CartContext.Provider value={{addProductToCart,getProductToCart,updataProductInCart,deleteProductInCart,cartNumber}}>
            {props.children}
        </CartContext.Provider>
    </div>
  )




  
}
