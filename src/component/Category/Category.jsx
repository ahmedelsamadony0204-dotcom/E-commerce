import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
export default function Category(props) {
  let category=props.categoryName
  let [isLoading,setLoading]=useState(true)
  let [product, setDetails] = useState([])
 function getProductCategory() {
  axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
    .then(({ data }) => {
      console.log(data.data)
     let allProduct=data.data
     let related=allProduct.filter((prod)=>{
        return prod.category.name===category
      })
      setDetails(related)
      setLoading(false)
      
    })
    .catch(() => {
      setLoading(false)
    })
}
  useEffect(() => {
    getProductCategory()
  }, [category])
   return (
      <div className='container'>
        {!isLoading ? (
          <div className='grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 my-6'>
  
            {product?.map((productInfo) => {
              return (
                <div className=' product flex flex-col p-2'>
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
                  <button className='btn'> Add to Cart</button>
  
                </div>
              )
            })}
  
  
  
          </div>
        ) : (
          <Loader />
        )}
      </div>
    )
}
