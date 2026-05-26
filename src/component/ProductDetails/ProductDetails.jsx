import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Category from '../Category/Category'
import { CartContext } from '../../context/cartContext'
import { toast } from 'react-hot-toast'
import ProductSlider from "../ProductSlider/ProductSlider";

export default function ProductDetails() {
  let { id } = useParams()
  const [details, setDetails] = useState(null)
  let { addProductToCart } = useContext(CartContext)
  async function addProductItem(id) {
    let response = await addProductToCart(id)
    if (response.data.status == "success") {
      toast.success(response?.data.message, {
        duration: 4000,
        position: 'top-center',
      })

    } else {
      toast.error(response?.data.message, {
        duration: 4000,
        position: 'top-center',
      })

    }

  }


  function getProductDetails() {
    axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then((data) => {
        console.log(data)
        setDetails(data.data.data)


      })

      .catch((error) => {
        console.log(error)
      })


  }
  useEffect(() => {
    getProductDetails()
  }, [id])

  return (
    <>
      <div className='container'>

        <div className='flex flex-col md:flex-row justify-between items-center my-2 md:my-6 gap-2 md:gap-6'>

          <div className='md:w-1/4 mt-4 md:mt-10'>
            <ProductSlider items={details?.images} />
          </div>

          <div className='w-full md:w-3/4 flex flex-col items-center'>

            <h1 className='text-slate-400'>
              {details?.title}
            </h1>

            <p>
              {details?.description}
            </p>

            <div>

              <p>{details?.category?.name}</p>

              <div className='flex justify-between'>
                <span>{details?.price}</span>

                <span>
                  {details?.ratingsQuantity}
                  <i className='fas fa-star text-yellow-500'></i>
                </span>

              </div>

            </div>

            <button
              onClick={() => addProductItem(details.id)}
              className='bg-green-600 w-full rounded btn cursor-pointer'
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>
      <Category categoryName={details?.category?.name} />
    </>


  )
}


