import React from 'react'

const Stats = () => {
  return (
    <>
      <div>
        <h1 className='text-3xl font-semibold tracking-tighter m-5'>Your Stats</h1>
        <ul className='flex m-10 gap-10 '>
          <li>Presentations</li>
          <li>Views</li>
          <li>Reads</li>
          <li>Followers</li>
          <li>Subcribers</li>
        </ul>
      </div>
    </>
  )
}

export default Stats