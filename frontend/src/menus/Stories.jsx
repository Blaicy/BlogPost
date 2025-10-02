import React from 'react'

const Stories = () => {
  return (
    <>
      <div>
        <h1 className='text-3xl font-semibold tracking-tighter m-5'>Stories</h1>
        <ul className="flex items-center gap-6 m-10 font-mono">
          <li className='hover:text-primary cursor-pointer hover:underline'>Drafts</li>
          <li className='hover:text-primary cursor-pointer hover:underline'>Published</li>
          <li className='hover:text-primary cursor-pointer hover:underline'>Unlisted</li>
          <li className='hover:text-primary cursor-pointer hover:underline'>Submissions</li>
        </ul>
      </div>
    </>
  )
}

export default Stories