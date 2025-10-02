import React from 'react'
import {toast} from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Blog from './Blog'

const HomePage = () => {
  return (
    <>
      <div className='min-h-screen mx-auto'>
        <Navbar />
        <Blog />
       
      </div>
    </>
  )
}

export default HomePage