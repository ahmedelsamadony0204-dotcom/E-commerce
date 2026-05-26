import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import { CartContext } from '../../context/cartContext'
import { Link } from 'react-router-dom'
import { Helmet } from "react-helmet"
import Checkout from '../checkout/checkout'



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


      <div className='container flex flex-col lg:flex-row justify-between gap-6'>

        {/* TABLE */}
        <div className='flex-[3]'>

          {product?.products?.length > 0 ? (

            <div className="overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default my-5">

              <table className="w-full text-sm text-left text-body">

                <thead className="text-sm bg-neutral-secondary-medium border-b border-default-medium">
                  <tr>
                    <th className="px-6 py-3">Image</th>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3">Qty</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Action</th>
                  </tr>
                </thead>

                <tbody>

                  {product?.products?.map((item) => (
                    <tr key={item.product.id} className="border-b hover:bg-gray-100">

                      <td className="p-4">
                        <img
                          src={item.product.imageCover}
                          className="w-16 md:w-24"
                        />
                      </td>

                      <td className="px-6 py-4 font-semibold">
                        {item.product.title}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">

                          <button onClick={() => updateProduct(item.product.id, item.count - 1)}>
                            -
                          </button>

                          <span>{item.count}</span>

                          <button onClick={() => updateProduct(item.product.id, item.count + 1)}>
                            +
                          </button>

                        </div>
                      </td>

                      <td className="px-6 py-4">
                        {item.price} EGP
                      </td>

                      <td className="px-6 py-4">
                        <button onClick={() => deleteProduct(item.product.id)}>
                          Remove
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          ) : (
            <h1 className='text-xl text-green-600 text-center'>
              There is no items in cart
            </h1>
          )}

        </div>

        {/* SUMMARY */}
        <div className='flex-[1] my-5'>

          <div className="bg-neutral-primary-soft p-6 border rounded-base shadow-xs">

            <h2 className='text-2xl text-green-600 text-center'>
              Shopping Cart
            </h2>

            <h5 className="text-xl text-center mt-4">
              Total: {product?.totalCartPrice}
            </h5>

            <div className="flex justify-center mt-6">

              <Link
                to={`/checkout/${product?._id}`}
                className="bg-green-700 text-white px-4 py-2 rounded"
              >
                Checkout
              </Link>

            </div>

          </div>

        </div>

      </div>

    </>


  )

}

