import React, { useRef, useEffect, useState } from "react"
import { useSelector } from 'react-redux'
import { motion } from "framer-motion"
import { ProductCard } from "./ProductCard"
import { ThemedText } from "../Theme/ThemeText"
import { FaCircleChevronLeft, FaCircleChevronRight } from "react-icons/fa6"

export const ProductSlide = ({ products, title }) => {
  const carouselRef = useRef(null)
  const [width, setWidth] = useState(0)
  
  const cartItems = useSelector(state => state.cart.items)

  const availableProducts = products.filter(product => 
    !cartItems.some(cartItem => cartItem.id === product.id)
  )

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth)
    }
  }, [availableProducts])

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 250 // adjust slide step
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      })
    }
  }

  if (availableProducts.length === 0) {
    return (
      <div className="my-8">
        <ThemedText
          variant="h2"
          font="inter"
          weight="font-bold"
          className="text-xl"
        >
          Featured Products
        </ThemedText>
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <ThemedText variant="p" font="poppins" color="text-gray-600">
            All products have been added to your cart! 🎉
          </ThemedText>
        </div>
      </div>
    )
  }

  return (
    <div className="my-8 relative">
      <ThemedText
        variant="h2"
        font="inter"
        weight="font-bold"
        className="text-2xl mb-4"
      >
        {title ? `${title}` : ''}
      </ThemedText>

      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
      >
        <FaCircleChevronLeft className="w-6 h-6 text-blue-500" />
      </button>

      {/* Carousel */}
      <motion.div
        ref={carouselRef}
        className="overflow-hidden cursor-grab"
        whileTap={{ cursor: "grabbing" }}
      >
        <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            className="flex gap-4 py-5"
        >
            {availableProducts.slice(0, 7).map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </motion.div>
      </motion.div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
      >
        <FaCircleChevronRight className="w-6 h-6 text-blue-500" />
      </button>
    </div>
  )
}
