import React from "react";
import CartItem from "../CartItem";
import { useContext } from "react";
import UserContext from "../../contexts/UserContext";
import { ref, set, update } from "firebase/database";
import { database } from "../../firebase"; // Assuming your initialization is in firebase.js

const Cart = () => {
  const { user, setUser } = useContext(UserContext);
  user.cart.map((item) => {
    console.log(item);
  });

  async function handleCheckout() {
    user.orders = [...user.orders, ...user.cart];
    setUser({
      ...user,
      cart: [],
      orders: user.orders,
    });
    const userRef = ref(database, "users/" + user.mobile);
    await update(userRef, { cart: [], orders: user.orders });
    alert("Checkout successful! Your order has been placed.");
  }

  return (
    <div className="w-[100%] p-4 flex flex-col justify-center items-center">
      {user.cart.map((item, index) => {
        return (
          <CartItem
            key={index}
            productName={item.title}
            productPrice={item.price}
            image={item.images[0]}
            description={item.description}
          />
        );
      })}

            {user.cart.length > 0 && (
        <div className="w-[15%] bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex justify-center mb-6 border border-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:shadow-none">
          <div className="text-center">
            <p className="text-2xl font-semibold text-gray-800 leading-tight dark:text-white">
              Total: $
              {user.cart
                .reduce((total, item) => total + item.price, 0)
                .toFixed(2)}
            </p>
          </div>
        </div>
      )}

      {/* Checkout */}
      {user.cart.length > 0 ? (
        <button
          onClick={handleCheckout}
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
        >
          Proceed to Checkout
        </button>
      ) : (
        <p className="text-gray-500 text-lg">Your cart is empty.</p>
      )}


    </div>
  );
};

export default Cart;
