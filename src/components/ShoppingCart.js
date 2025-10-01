// ShoppingCart.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { products } from '../data/products';
import {
  REMOVE_ITEM,
  UPDATE_QUANTITY,
  CLEAR_CART
} from '../store/actionTypes';
import { ThemedText } from '../components/Theme/ThemeText';
import { ThemedButton } from '../components/Theme/ThemedButton';
import { MdDeleteOutline } from 'react-icons/md';
import { ProductSlide } from './Product/ProductSlide';

const ShoppingCart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleRemoveItem = (itemId) => {
    dispatch({ type: REMOVE_ITEM, payload: itemId });
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch({ type: REMOVE_ITEM, payload: itemId });
    } else {
      dispatch({ type: UPDATE_QUANTITY, payload: { id: itemId, quantity: newQuantity } });
    }
  };

  const handleCheckout = () => {
    alert(`Proceeding to checkout with $${subtotal.toFixed(2)}`);
  };

  if (cartItems.length === 0) {
    return (
      <div className=" pt-10 min-h-screen">
        <ThemedText variant="h2" font="inter" weight="font-bold" className="text-xl mb-6">
          Your Cart is Empty
        </ThemedText>
        <ThemedText variant="p" font="poppins" color="text-gray-600">
          Add some items to get started!
        </ThemedText>
        <ProductSlide products={products} />
      </div>
    );
  }

  return (
    <div className="pt-10 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart Items Section */}
        <div className="flex-1 bg-white rounded-lg shadow-sm p-6">
          <ThemedText variant="h2" font="inter" weight="font-bold" className="text-xl mb-6">
            Cart ({totalItems})
          </ThemedText>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="md:flex items-center space-y-5 gap-4 p-4 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center flex-1 gap-5">
                  {/* Product Image */}
                  <div className="w-16 h-16 bg-blue-500 rounded-lg flex-shrink-0 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <ThemedText variant="h3" font="inter" weight="font-semibold" className="text-sm mb-1">
                      {item.name}
                    </ThemedText>
                    <ThemedText variant="p" font="poppins" color="text-gray-600" className="text-sm">
                      In Stock
                    </ThemedText>
                  </div>

                  {/* Price */}
                  <div className="flex flex-col items-end gap-1">
                    <ThemedText variant="h3" font="inter" weight="font-bold" className="text-lg">
                      $ {(item.price * item.quantity).toFixed(2)}
                    </ThemedText>
                    <div className='flex gap-2' >
                      <ThemedText variant="p" font="poppins" color="text-gray-500" className="text-sm line-through">
                        $ {(item.price * item.quantity * 1.28).toFixed(2)}
                      </ThemedText>
                      <ThemedText variant="p" font="poppins" color="text-blue-500" className="text-sm">
                        -28%
                      </ThemedText>                    
                    </div>
                  </div>                  
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="w-8 h-8 bg-gray-300 hover:bg-gray-400 rounded flex items-center justify-center text-white font-bold transition-colors"
                  >
                    −
                  </button>
                  <ThemedText variant="p" font="inter" className="w-8 text-center">
                    {item.quantity}
                  </ThemedText>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="w-8 h-8 bg-blue-500 hover:bg-blue-700 rounded flex items-center justify-center text-white font-bold transition-colors"
                  >
                    +
                  </button>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="w-8 h-8 bg-red-500 hover:bg-red-600 rounded flex items-center justify-center text-white transition-colors ml-2"
                    title="Remove item"
                  >
                    <MdDeleteOutline size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Remove Button */}
          <div className="mt-4">
            <button
              onClick={() => dispatch({ type: CLEAR_CART })}
              className="text-blue-500 hover:text-blue-700 text-sm font-medium transition-colors flex items-center gap-1"
            >
              <MdDeleteOutline size={24} /> Remove All
            </button>
          </div>
        </div>

        {/* Cart Summary Section */}
        <div className="w-full lg:w-80">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
            <ThemedText variant="h3" font="inter" weight="font-bold" className="text-lg mb-4">
              CART SUMMARY
            </ThemedText>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <ThemedText variant="p" font="poppins" color="text-gray-700">
                  Subtotal
                </ThemedText>
                <ThemedText variant="h3" font="inter" weight="font-bold">
                  $ {subtotal.toFixed(2)}
                </ThemedText>
              </div>
            </div>

            <ThemedButton
              title={`Checkout ($ ${subtotal.toFixed(2)})`}
              width="w-full"
              className="bg-blue-500 hover:bg-blue-500 text-white py-3 rounded-lg font-medium transition-colors"
              onClick={handleCheckout}
            />
          </div>
        </div>
      </div>
      <ProductSlide products={products} />
    </div>
  );
};

export default ShoppingCart;