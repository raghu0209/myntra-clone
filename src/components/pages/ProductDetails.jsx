import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductsContext } from "../../contexts/ProductsContext";
import Card from "../common/Card";
import { ref, set, update } from "firebase/database";
import { database } from "../../firebase"; // Assuming your initialization is in firebase.js
import { Navigate, useNavigate } from "react-router-dom";
import UserContext from "../../contexts/UserContext";

const ProductDetails = () => {
  const products = useContext(ProductsContext) || [];
  const { title } = useParams();
  const { user, login } = useContext(UserContext);

  // Try to match decoded title (route may encode spaces/characters)
  const decodedTitle = decodeURIComponent(title || "");
  const productFound = products.find(
    (product) => product?.title?.toLowerCase() === decodedTitle.toLowerCase()
  );

  // If no product found, show a friendly message
  if (!productFound) {
    return (
      <div>
        <div className="text-center mt-10">Product not found.</div>
      </div>
    );
  }

  // Filter similar products safely (guard category access)
  const similarProducts = products.filter((product) => {
    return (
      product?.category?.name === productFound?.category?.name &&
      product?.title !== productFound?.title
    );
  });

  async function handleAddingToCart() {
    const userRef = ref(database, "users/" + user.mobile);
    await update(userRef, { cart: [...user.cart, productFound] });
    login({
      ...user,
      cart: [...user.cart, productFound],
    });
    console.log(user.cart.length);
  }

  async function handleOrder() {
    const updatedOrders = [...user.orders, productFound];
    const userRef = ref(database, "users/" + user.mobile);
    await update(userRef, { orders: updatedOrders });
    login({
      ...user,
      orders: updatedOrders,
    });
    alert("Order placed successfully!");
  }

  return (
    <div>
      <div className="flex gap-5 justify-center align-top mt-6 p-8">
        <div className="w-[50%] overflow-hidden">
          <img
            src={productFound.images[0]}
            alt={productFound.title}
            className="h-auto hover:scale-110 transition-all"
          />
        </div>
        <div className="product-details w-[50%]">
          <p className="text-3xl uppercase font-bold mb-4">
            {productFound.title}
          </p>
          <p className="text-sm capitalize font-normal text-gray-400 mb-4">
            {productFound.description}
          </p>
          <p className="text-3xl font-semibold mb-2">
            ${productFound.price}{" "}
            <span className="text-sm text-gray-400 mr-1">MRP</span>
            <span className="text-sm text-gray-400 line-through">
              {Math.floor(productFound.price + 1.4)}
            </span>
          </p>
          <p className="text-green-500 text-sm lowercase font-semibold mb-4">
            Inclusive of all taxes
          </p>
          <div className="flex gap-1">
            <button
              className="p-4 bg-[#FF3E6C] text-white font-medium uppercase hover:bg-black transition-all"
              onClick={handleAddingToCart}
            >
              Add to cart
            </button>
            <button onClick={handleOrder} className="p-4 bg-[#FF3E6C] text-white font-medium uppercase hover:bg-black transition-all">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <div className="similar-products text-center">
        <h2 className="text-1xl uppercase font-bold mb-4">Similar Products</h2>
        <div className="flex flex-wrap gap-2 justify-center items-center">
          {similarProducts.map((product) => {
            return (
              <Card
                images={product.images}
                title={product.title}
                slug={product.slug}
                price={product.price}
                key={product.id}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
