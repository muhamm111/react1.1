import React, { useEffect, useState } from 'react'

const Product = () => {

  const [product, setProduct] = useState([])
  const Getproduct = async () => {
    try {
      const response = await fetch('https://dummyjson.com/product')
      const data = await response.json()
      setProduct(data.products)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    Getproduct()

  }, [])
  console.log(product);




  return (
    <div className='flex items-center justify-center flex-wrap gap-3'>
      {product.map(item => (
        <div className="card bg-base-100 w-96 shadow-sm shadow-primary">
          <figure>
            <img
              src={item.thumbnail}
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{item.title}</h2>
            <p>{item.description}</p>
            <p className="font-bold">{item.category}</p>
            <p className="bg-white rounded-2xl font-bold w-max p-1 text-black  ">${item.price}</p>

            <div className="card-actions justify-end">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>
      ))}

    </div>
  )
}

export default Product