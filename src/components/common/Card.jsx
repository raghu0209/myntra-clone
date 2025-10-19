import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({key, images, title, slug, price}) => {
  return (
  <Link to={`/product/${title}`}>
  <div className='w-full sm:w-[250px] p-[10px] m-0 sm:m-[10px] flex flex-col gap-2 rounded-md border-[1px] border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 card-surface justify-start hover:shadow-lg transition-all'>
        {/* Fixed image container with consistent dimensions */}
  <div className='w-full h-[240px] sm:h-[240px] overflow-hidden rounded-md shadow-md bg-gray-100 dark:bg-gray-800'>
          <img 
            src={images[2]} 
            alt={slug} 
            className='w-full h-full object-cover object-center'
          />
        </div>
        
        {/* Product details */}
        <div className='flex flex-col gap-1 flex-grow'>
          <h1 className='text-black dark:text-white font-bold text-[13px] line-clamp-2'>{title}</h1>
          <p className='text-gray-600 dark:muted-text text-[12px] line-clamp-1'>{slug}</p>
          <p className='text-black dark:text-white font-bold text-[15px]'>
            ${price} 
            <span className='muted-text text-[12px] line-through inline-block ml-1'>
              ${Math.floor(price*1.40)}
            </span>
          </p>
        </div>
    </div>
    </Link>
  )
}

export default Card
