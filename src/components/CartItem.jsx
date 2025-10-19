import React, { useContext } from 'react';
import UserContext from '../contexts/UserContext';
import { ref, update } from "firebase/database";
import { database } from "../firebase";

const CartItem = ({ productName, productPrice, image, description, showRemoveButton = true }) => {
  const { user, login } = useContext(UserContext);

  async function removeItem() {
    const updatedCart = user.cart.filter(item => item.title !== productName);
    login({
      ...user,
      cart: updatedCart
    });
    const userRef = ref(database, "users/" + user.mobile);
    await update(userRef, { cart: updatedCart });
  }

  return (
    <div className='w-full bg-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6 border border-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:shadow-none'>
      <div className='w-full sm:w-[40%] h-[220px] sm:h-[280px] overflow-hidden rounded-lg bg-gray-50 flex-shrink-0 dark:bg-gray-700'>
        <img
          src={image}
          alt={description}
          className='w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500'
        />
      </div>
  <div className='flex flex-col justify-between py-2 flex-1'>
        <div className='space-y-3'>
          <h3 className='text-2xl font-semibold text-gray-800 leading-tight dark:text-white'>{productName}</h3>
          <p className='text-gray-600 text-sm leading-relaxed line-clamp-3 dark:text-gray-300'>{description}</p>
        </div>
        <div className='flex items-center justify-between mt-4'>
          <p className='text-3xl font-bold text-emerald-600'>${productPrice}</p>
          {showRemoveButton && (
            <button
              onClick={removeItem}
              className='px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-200 text-sm font-medium'
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartItem;
