import React from 'react'
import { ProductsContext } from '../../contexts/ProductsContext'
import { useContext } from 'react'
import Card from '../common/Card'

const Miscellaneous = () => {
  const products = useContext(ProductsContext) || [];

  // Filter products by Miscellaneous category
  const miscProducts = products.filter(
    (product) => product?.category?.name === "Miscellaneous"
  );

  return (
  <div className='min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-gray-900 dark:to-gray-800'>
      {/* Filter/Sort Bar */}
  <div className='bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm dark:bg-gray-800 dark:border-gray-700'>
        <div className='max-w-7xl mx-auto px-8 py-4 flex justify-between items-center flex-wrap gap-4'>
          <p className='text-gray-600 font-medium'>
            Showing <span className='font-bold text-gray-900'>{miscProducts.length}</span> products
          </p>
        </div>
      </div>

      {/* Products Grid Section */}
      <div className='max-w-7xl mx-auto px-8 py-16'>
        {miscProducts.length > 0 ? (
          <>
            {/* Decorative Background Elements */}
            <div className='relative'>
              <div className='absolute -top-20 left-0 w-64 h-64 bg-teal-100/50 rounded-full blur-3xl -z-10'></div>
              <div className='absolute top-1/2 right-0 w-64 h-64 bg-purple-100/50 rounded-full blur-3xl -z-10'></div>

              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                {miscProducts.map((product) => (
                  <div
                    key={product.id}
                    className='transform hover:-translate-y-2 transition-all duration-300'
                  >
                    <Card
                      images={product.images}
                      title={product.title}
                      slug={product.slug}
                      price={product.price}
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className='text-center py-20'>
            <div className='w-40 h-40 bg-gradient-to-br from-teal-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg'>
              <span className='text-7xl'>🎁</span>
            </div>
            <h3 className='text-3xl font-bold text-gray-800 mb-3'>No Miscellaneous Items Available</h3>
            <p className='text-gray-600 text-lg mb-8'>
              Check back soon for exciting new finds and unique items!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Miscellaneous;
