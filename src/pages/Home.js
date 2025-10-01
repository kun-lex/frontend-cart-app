import React from 'react'
import { ProductSlide } from '../components/Product/ProductSlide'
import { products } from '../data/products'
function Home() {
  return (
    <div>
        <ProductSlide title={'Featured Products'} products={products} />
    </div>
  )
}

export default Home