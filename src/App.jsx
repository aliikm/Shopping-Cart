import { useState } from 'react'
import { BrowserRouter, Routes , Route, Navigate} from 'react-router-dom'
import Products from './pages/Products'
import Details from './pages/Details'
import Checkout from './pages/Checkout'
import Pagenotfound from './pages/404'

function App() {
 

  return (
  <Routes>
   <Route index element={<Navigate to= "/products"/>}/>
   <Route path='/products' element={<Products/>}/>
   <Route path='/products/:id' element={<Details/>}/>
   <Route path='/cheackout' element={<Checkout/>}/>
   <Route path='/*' element={<Pagenotfound/>}/>
  </Routes>
  )
}

export default App
