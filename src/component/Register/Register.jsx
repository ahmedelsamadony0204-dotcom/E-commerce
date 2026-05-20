
import React, { useContext, useState } from 'react'
import { Formik, useFormik, validateYupSchema } from 'formik';
import axios from "axios"
import * as Yup from "yup"
import Login from '../Login/Login';
import {useNavigate } from 'react-router-dom';
import { userContext } from '../../context/userContext';
export default function Register() {
let navigate=useNavigate()
const[apiError,setError]=useState(0)
const[isLoading,setLoading]=useState(false)
let{isLogin,setLogin}=useContext(userContext)

  function handleRegister( formsData){
      setLoading(true)
    
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",formsData).
    then((response)=>{
        setLoading(false)
        console.log("success",response)
        if(response?.data?.message==="success"){
            setLogin(response?.data?.token)
            localStorage.setItem("userToken",response.data.token)
            navigate("/login")
            
        }
       
    }).catch((error)=>{
        setLoading(false)
        console.log(error.response?.data?.message)
        setError(error.response?.data?.message)
    })
  
   
   
    
   

  }
 let validationSchema=Yup.object({
    name:Yup.string().required("name is required").min(3,"min length is 3").max(10,"max length is 10"),
    email:Yup.string().required("Email is required").email("Enter a valid email"),
    phone:Yup.string().required("Phone is required").matches(/^01[1250][0-9]{8}$/,"enter valid phone"),
    password:Yup.string().required("password is required").matches(/^[A-Z][a-z0-9]{6,8}$/,"max length is 10"),
    rePassword:Yup.string().required("rePassword is required").oneOf([Yup.ref("password")])
  })


  
    let formik=useFormik({
        initialValues:{
            name:"",
            email:"",
            password:"",
            rePassword:"",
            phone:"",
            
        },
        
    onSubmit:handleRegister,
    validationSchema:validationSchema

    })
  
  return (
    <div className="bg-gray-100 flex h-screen items-center justify-center px-4 sm:px-6 lg:px-8">
    <div className="w-full max-w-md space-y-8">
        <div className="bg-white shadow-md rounded-md p-6">

        
            <h2 className="my-3 text-center text-3xl font-bold tracking-tight text-gray-900">
              Register
            </h2>
             {apiError?<div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100  dark:text-red-400" role="alert">
                    <span class="font-medium">{apiError}</span></div>:null}

            <form onSubmit={formik.handleSubmit} className="space-y-6" method="POST">

                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Username</label>
                    <div className="mt-1">
                        <input name="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} id='name' type="text" required className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-green-500 sm:text-sm" />
                      {formik.errors.name&&formik.touched.name?<div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100  dark:text-red-400" role="alert">
                    <span class="font-medium">{formik.errors.name}</span></div>:null}  
                    </div>
                </div>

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
                    <label htmlFor="rePassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
                    <div className="mt-1">
                        <input name="rePassword" value={formik.values.rePassword}  onChange={formik.handleChange} onBlur={formik.handleBlur} type="password" autoComplete="rePassword" required className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" />
                        {formik.errors.rePassword&&formik.touched.rePassword?<div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100  dark:text-red-400" role="alert">
                    <span class="font-medium">{formik.errors.rePassword}</span></div>:null}  
                    </div>
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                    <div className="mt-1">
                        <input name="phone" value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur} type="tel" autoComplete="phone" required className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" />
                          {formik.errors.rePassword&&formik.touched.rePassword?<div class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100  dark:text-red-400" role="alert">
                    <span class="font-medium">{formik.errors.rePassword}</span></div>:null}  
                    </div>
                </div>

                <div>
                    <button disabled={!(formik.isValid&&formik.dirty)} type="submit" className="flex w-full justify-center rounded-md border border-transparent bg-green-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2">Register
                        {isLoading?<i className='fa  fa-spinner fa-spin mx-3'></i>:null}
                        </button>
                </div>
            </form>
        </div>
    </div>
</div>
  )
}
