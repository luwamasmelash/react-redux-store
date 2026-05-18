import React from 'react'
import { Navbar } from './components/Navbar'
import { BasketProduct } from './components/BasketProduct'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { updateTotal } from './features/basketSlice'

export const App = () => {
  const { products } = useSelector((store) => store.basket);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(updateTotal())
  },[products, dispatch])

  return (
    <div>
      <Navbar />
      <h1 className='text-center text-3xl font-medium mt-2 py-4'>Redux Store</h1>
      <BasketProduct />
    </div>
  )
}
