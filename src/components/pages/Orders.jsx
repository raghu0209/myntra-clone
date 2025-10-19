import React from 'react'
import { useContext } from 'react';
import UserContext from '../../contexts/UserContext';
import CartItem from '../CartItem';

const Orders = () => {

    const { user } = useContext(UserContext);


  return (
    <div className='w-[100%] p-4 flex flex-col justify-center items-center'>
        {
            user.orders.length === 0 ? (
                <div className="text-center mt-10">You have no orders placed yet.</div>
            ) : (
                <div className="w-[100%] p-4 flex flex-col justify-center items-center">
                    {user.orders.map((item, index) => {
                        return <CartItem key={index} productName = {item.title} productPrice = {item.price} image = {item.images[0]} description = {item.description} showRemoveButton={false}/>;
                    })}
                </div>
            )
        }
    </div>
  )
}

export default Orders