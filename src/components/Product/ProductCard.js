import React, { useState } from "react";
import { useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { ThemedText } from "../Theme/ThemeText";
import { ThemedButton } from "../Theme/ThemedButton";
import { ADD_ITEM } from "../../store/actionTypes";

export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleAddToCart = () => {
    setLoading(true);
    
    setTimeout(() => {
      dispatch({ type: ADD_ITEM, payload: product });
      setTimeout(() => {
        setLoading(false);
        navigate("/cart");
      }, 500);
    }, 2500);
  };

  return (
    <div className="min-w-[150px] sm:min-w-[150px] md:min-w-[200px] bg-white shadow-md rounded-lg overflow-hidden w-[100px] flex-shrink-0 cursor-pointer">
      <img 
        src={product.image} 
        alt={product.name} 
        className="h-[150px] w-full object-cover" 
      />
      <div className="p-4">
        <ThemedText variant="h6" font="inter" weight="font-semibold" className="text-[16px]">
          {product.name}
        </ThemedText>
        <ThemedText variant="p" font="poppins" color="text-gray-700" className="mt-1">
          ${product.price.toFixed(2)}
        </ThemedText>
        <div className="mt-3">
          <ThemedButton
            title="Add to Cart" 
            width="w-full" 
            onClick={handleAddToCart}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};