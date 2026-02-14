import React, { useEffect, useState } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router'
import HomePage from './Pages/HomePage'
import ErrorPage from './Pages/ErrorPage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addProducts } from './redux/Products.slice'
import SingleProductPage from './Pages/SingleProductPage'
import Loader from './components/Home/Loader'
import CartPage from './Pages/CartPage'

const IndexPage = () => {

  const dispatch = useDispatch()

  const [loading,setLoading] = useState(true)

  const fetchProduct = async()=>{
    try{
      const response = await axios.get("https://fakestoreapi.com/products")
      const data = await response.data
      dispatch(addProducts(data))
    }catch(error){
      console.log(error)
    }finally
    {
      setLoading(false)
    }
  }

  useEffect(()=>{
    fetchProduct()
  },[])
  if(loading)
  {
    return <div className='min-h-screen flex items-center justify-center'>
      <Loader />
    </div>
  }

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<SingleProductPage />}/>
          <Route path='/cart' element={<CartPage />} />
          <Route path='*' Components={ErrorPage} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default IndexPage
