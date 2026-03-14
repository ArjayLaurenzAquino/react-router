import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutUs from './pages/AboutUs'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import DefaultLayout from './layouts/DefaultLayout'



function App() {
  //const [count, setCount] = useState(0)

  return (


    <BrowserRouter>
      <Routes >
        <Route element={<DefaultLayout />}>
          <Route path="/" Component={HomePage} />
          <Route path='/AboutUs' Component={AboutUs} />
          <Route path='/Products' Component={Products} />
          <Route path='/Products/:id' Component={ProductDetail} />
        </ Route>
      </Routes>

    </BrowserRouter>
  )
}

export default App
