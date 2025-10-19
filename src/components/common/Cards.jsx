import React, { useContext } from 'react'
import { ProductsContext } from '../../contexts/ProductsContext'
import Card from './Card';

const Cards = () => {
    const products = useContext(ProductsContext) || [];
    
  return (
  <div className='max-w-7xl mx-auto px-4'>
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center items-start'>
      {products.map((product)=>{
        return <Card images={product.images} title={product.title} slug={product.slug} price={product.price} key={product.id}/>
      })}
    </div>
  </div>
  )
}

export default Cards
