import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import { CartContext } from '../../context/cartContext'
import { Link } from 'react-router-dom'
import { Helmet } from "react-helmet"
import  Checkout from '../checkout/checkout'



export default function Carts() {
  let { getProductToCart } = useContext(CartContext)
  let { updataProductInCart } = useContext(CartContext)
  let { deleteProductInCart } = useContext(CartContext)
  let [product, setProduct] = useState(null)

  async function getProduct() {
    let { data } = await getProductToCart()
    console.log(data)
    setProduct(data?.data)
  }
  async function updateProduct(productId, count) {
    let { data } = await updataProductInCart(productId, count)
    console.log(data)
    setProduct(data?.data)
  }
  async function deleteProduct(productId) {
    let { data } = await deleteProductInCart(productId)
    console.log(data)
    setProduct(data?.data)
  }

  useEffect(() => {
    getProduct()
  }, [])
  return (
    <>
      <Helmet>

        <title>Carts</title>

      </Helmet>


      <div className='flex flex-wrap justify-between ps-3 '>


        <div className='my-12 w-8/12 px-3'>

          {product?.products?.length > 0 ? (

            <>
              <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default my-5">

                <table className="w-full mx-auto text-sm text-left rtl:text-right text-body">

                  <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                    <tr>
                      <th scope="col" className="px-16 py-3">
                        <span className="sr-only">Image</span>
                      </th>

                      <th scope="col" className="px-6 py-3 font-medium">
                        Product
                      </th>

                      <th scope="col" className="px-6 py-3 font-medium">
                        Qty
                      </th>

                      <th scope="col" className="px-6 py-3 font-medium">
                        Price
                      </th>

                      <th scope="col" className="px-6 py-3 font-medium">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>

                    {product?.products?.map((item) => {

                      return (
                        <tr
                          key={item.product.id}
                          className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                        >

                          <td className="p-4">
                            <img
                              src={item.product.imageCover}
                              className="w-16 md:w-24 max-w-full max-h-full"
                              alt={item.product.title}
                            />
                          </td>

                          <td className="px-6 py-4 font-semibold text-heading">
                            {item?.product?.title}
                          </td>

                          <td className="px-6 py-4">

                            <div className="relative flex items-center">

                              <button
                                onClick={() => {
                                  updateProduct(item?.product?.id, item?.count - 1)
                                }}
                                type="button"
                                className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                              >
                                -
                              </button>

                              <input
                                type="text"
                                className="shrink-0 text-heading border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-0 max-w-[2.5rem] text-center"
                                value={item.count}
                                readOnly
                              />

                              <button
                                onClick={() => {
                                  updateProduct(item?.product?.id, item?.count + 1)
                                }}
                                type="button"
                                className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                              >
                                +
                              </button>

                            </div>

                          </td>

                          <td className="px-6 py-4 font-semibold text-heading">
                            {item?.price} EGP
                          </td>

                          <td className="px-6 py-4">

                            <button
                              onClick={() => {
                                deleteProduct(item?.product?.id)
                              }}
                              className="font-medium text-fg-danger hover:underline"
                            >
                              Remove
                            </button>

                          </td>

                        </tr>
                      )
                    })}

                  </tbody>

                </table>

              </div>
            </>

          ) : (

            <h1 className='text-xl text-green-600 text-center'>
              There is no items in cart
            </h1>

          )}

        </div>
        <div className='my-12 w-2.5/12 mx-auto'>
          <div className="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
            <a className='text-3xl flex text-green-600 justify-center text-center' href="#">
              Shopping Cart
            </a>
            <div>
           
              <a href="#">
                <h5 className="text-xl text-heading font-semibold tracking-tight text-center">total price:{product?.totalCartPrice}</h5>
              </a>
              <div className="flex items-center justify-center justify-between mt-6">
               
                <Link to={`/checkout/${product?._id}`} type="button" className="flex items-center justify-center bg-green-700  text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none">
                  Checkout 
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>


    </>


  )

}

