import React, { createContext } from 'react'

const ProductContext =createContext()
const ProductProvider = () => {
  return (
    <div>ProductProvider</div>
  )
}

export default ProductProvider