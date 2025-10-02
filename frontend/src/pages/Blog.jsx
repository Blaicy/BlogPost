import React from 'react'

const Blog = () => {
  return (
    <>
    <div className='p-16 font-serif '>
      <h1 className='text-7xl mb-7'>Unfiltered Words &< br />Untold Stories</h1>
      <p className='text-2xl tracking-wider font-medium text-primary'>A space to read, rant, and relate.</p>
      <div className='flex justify-between'>
         <img src='/images/F1.jpg' className='rounded-full h-40 w-40 object-cover'/>
         <img src='/images/Food.jpg' className='rounded-full h-40 w-40 object-cover'/>
         <img src='/images/Foods.jpg' className='rounded-full h-40 w-40 object-cover'/>
      </div>
      </div>
    </>
  )
}

export default Blog 