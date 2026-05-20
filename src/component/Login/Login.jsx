
import React, { useContext, useState } from 'react'
import { Formik, useFormik, validateYupSchema } from 'formik';
import axios from "axios"
import * as Yup from "yup"
import { userContext } from '../../context/userContext';
import {Helmet} from "react-helmet";

import {useNavigate } from 'react-router-dom';
export default function Login() {
let navigate=useNavigate()
let {setLogin}=useContext(userContext)
const[apiError,setError]=useState(0)
const[isLoading,setLoading]=useState(false)
  function handleLogin( formsData){
      setLoading(true)

    
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin",formsData).
    then((response)=>{
        setLoading(false)
        console.log("success",response)
        if(response.data.message==="success"){
            localStorage.setItem("userToken",response.data.token)
            setLogin(response.data.token)
            navigate("/")
        }
       
    }).catch((error)=>{
        setLoading(false)
        console.log(error.response.data.message)
        setError(error.response.data.message)
    })
  
   
   
    
   

  }
 let validationSchema=Yup.object({
    email:Yup.string().required("Email is required").email("Enter a valid email"),
    password:Yup.string().required("password is required").matches(/^[A-Z][a-z0-9]{6,8}$/,"max length is 10"),
   
  })


  
    let formik=useFormik({
        initialValues:{
            email:"",
            password:"", 
        },
        
    onSubmit:handleLogin,
    validationSchema:validationSchema

    })
  
  return (
    <>
      <Helmet>
            <title>Login</title>
            <meta name="description" content="Nested component" />
        </Helmet>
     <div className="bg-gray-100 flex h-screen items-center justify-center px-4 sm:px-6 lg:px-8">
    <div className="w-full max-w-md space-y-8">
        <div className="bg-white shadow-md rounded-md p-6">

        
            <h2 className="my-3 text-center text-3xl font-bold tracking-tight text-gray-900">
              Login
            </h2>
             {apiError?<div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100  dark:text-red-400" role="alert">
                    <span class="font-medium">{apiError}</span></div>:null}

            <form onSubmit={formik.handleSubmit} className="space-y-6" method="POST">

                

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <div className="mt-1">
                        <input name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} id='email' type="text" required className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" />
                        {formik.errors.email&&formik.touched.email?<div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100  dark:text-red-400" role="alert">
                    <span class="font-medium">{formik.errors.email}</span></div>:null}  
                    </div>
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                    <div className="mt-1">
                        <input name="password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}  id='password' type="password" autoComplete="password" required className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" />
                        {formik.errors.password&&formik.touched.password?<div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100  dark:text-red-400" role="alert">
                    <span class="font-medium">{formik.errors.password}</span></div>:null}  
                    </div>
                </div>

                

                <div>
                    <button disabled={!(formik.isValid&&formik.dirty)} type="submit" className="flex w-full justify-center rounded-md border border-transparent bg-green-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2">Login
                        {isLoading?<i className='fa  fa-spinner fa-spin mx-3'></i>:null}
                        </button>
                </div>
            </form>
        </div>
    </div>
</div>
    </>
   
  )
}
