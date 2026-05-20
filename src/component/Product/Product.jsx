import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { Link } from 'react-router-dom'
import ProductDetails from '../ProductDetails/ProductDetails'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import {toast} from 'react-hot-toast';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { CartContext } from '../../context/cartContext'
import MainSlider from '../mainSlider/mainSlider'
import { useQueries, useQuery } from '@tanstack/react-query'
import {Helmet} from "react-helmet";
export default function Product() {
  let{data,isError,error,isLoading,isFetching}=useQuery({queryKey:"recentProduct",queryFn:getProducts,
     refetchInterval:5000,
     staleTime:4000,
     select:(data)=>{
      return data?.data
     }
  }
   
  )
  let{addProductToCart,getProductToCart}=useContext(CartContext)
  let[category,setCategory]=useState([])
  
  function getProducts() {
   return axios.get("https://ecommerce.routemisr.com/api/v1/products")
      .then(({ data }) => {
       return data
      })
     
  }

 async function addProductItem(id){
    let response=await addProductToCart(id)
    console.log(response)
    if(response.data.message==="success"){
      toast.success(response.data.message,{
        duration:3000,
        position:'top-left'

      })
    }else{
       toast.success(response.data.message,{
        duration:3000,
        position:'top-left'
       
    })
  }
}


  function getProductCategory() {
  axios.get(`https://ecommerce.routemisr.com/api/v1/categories`)
    .then(({ data }) => {
      console.log(data.data)
     setCategory(data.data)
      
    })
    .catch(() => {
      setLoading(false)
    })
}
  useEffect(() => {
    getProducts(),
    getProductCategory()
  }, [])
  if (isLoading) {
  return <Loader />
} else {
  return (
    <>
      <Helmet>
            <title>Product</title>
          
        </Helmet>
      <MainSlider />

      <Swiper 
        modules={[Navigation]}
        spaceBetween={50}
        slidesPerView={6}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log('slide change')}
      >
        {category?.map((item) => (
          <SwiperSlide key={item._id}>
            <img
              src={item.image}
              className='h-40 w-full object-contain bg-white'
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className='container'>
        {!isLoading ? (
          <div className='row'>
            {data?.map((productInfo) => {
              return (
                <div key={productInfo.id} className='product w-1/6 flex flex-col p-2'>
                  
                  <Link to={`/productDetails/${productInfo.id}/${productInfo.category.name}`}>
                    <img src={productInfo.imageCover} alt={productInfo.title} />

                    <span className='text-green-500'>
                      {productInfo.category.name}
                    </span>

                    <h5>
                      {productInfo.title.split(" ").slice(0, 3).join(" ")}
                    </h5>

                    <div className='flex justify-between'>
                      <p>{productInfo.price} EGP</p>
                      <p>
                        {productInfo.ratingsQuantity}
                        <i className='fas fa-star text-yellow-500 ml-1'></i>
                      </p>
                    </div>
                  </Link>

                  <button
                    onClick={() => addProductItem(productInfo.id)}
                    className='btn'
                  >
                    Add to Cart
                  </button>

                </div>
              )
            })}
          </div>
        ) : null}
      </div>
    </>
  )
}
}