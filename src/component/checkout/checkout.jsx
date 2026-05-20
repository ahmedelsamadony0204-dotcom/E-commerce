import React, { useState } from 'react'
import { useFormik } from 'formik'
import axios from "axios"
import { useParams } from 'react-router-dom'
import {Helmet} from "react-helmet";

export default function Checkout() {

  let { cartId } = useParams()

  const [isLoading, setLoading] = useState(false)

  function handleLogin(formsData) {

    setLoading(true)

    axios.post(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
      {
        shippingAddress: formsData
      },
      {
        headers:{
          token: localStorage.getItem("userToken")
        },
        params:{
          url: "https://localhost:5175/"
        }
      }
    )

      .then((response) => {
        setLoading(false)
        console.log("success", response)
        window.location.href=response.data.session.url
      })

      .catch((error) => {
        setLoading(false)
        console.log(error)
      })
  }

  let formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },

    onSubmit: handleLogin,
  })

  return (
    
    <>

      <Helmet>
        <title>Checkout</title>
        <meta name="description" content="Helmet application" />
    </Helmet>
     <div className="bg-gray-100 flex h-screen items-center justify-center px-4 sm:px-6 lg:px-8">

      <div className="w-full max-w-md space-y-8">

        <div className="bg-white shadow-md rounded-md p-6">

          <h2 className="my-3 text-center text-3xl font-bold tracking-tight text-gray-900">
            Pay Now
          </h2>

          <form
            onSubmit={formik.handleSubmit}
            className="space-y-6"
          >

            {/* Details */}

            <div>

              <label
                htmlFor="details"
                className="block text-sm font-medium text-gray-700"
              >
                Details
              </label>

              <div className="mt-1">

                <input
                  name="details"
                  value={formik.values.details}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  id='details'
                  type="text"
                  required
                  className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm"
                />

                {
                  formik.errors.details && formik.touched.details ?

                    <div
                      className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100"
                      role="alert"
                    >
                      <span className="font-medium">
                        {formik.errors.details}
                      </span>
                    </div>

                    : null
                }

              </div>

            </div>

            {/* Phone */}

            <div>

              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700"
              >
                Phone
              </label>

              <div className="mt-1">

                <input
                  name="phone"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  id='phone'
                  type="text"
                  required
                  className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm"
                />

                {
                  formik.errors.phone && formik.touched.phone ?

                    <div
                      className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100"
                      role="alert"
                    >
                      <span className="font-medium">
                        {formik.errors.phone}
                      </span>
                    </div>

                    : null
                }

              </div>

            </div>

            {/* City */}

            <div>

              <label
                htmlFor="city"
                className="block text-sm font-medium text-gray-700"
              >
                City
              </label>

              <div className="mt-1">

                <input
                  name="city"
                  value={formik.values.city}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  id='city'
                  type="text"
                  required
                  className="px-2 py-3 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm"
                />

                {
                  formik.errors.city && formik.touched.city ?

                    <div
                      className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100"
                      role="alert"
                    >
                      <span className="font-medium">
                        {formik.errors.city}
                      </span>
                    </div>

                    : null
                }

              </div>

            </div>

            {/* Submit Button */}

            <div>

              <button
                type="submit"
                className="flex w-full justify-center rounded-md border border-transparent bg-green-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
              >

                Pay Now

                

              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
    
    </>
   
  )
}