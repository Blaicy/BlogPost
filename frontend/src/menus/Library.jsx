import React from 'react'
import { Link } from 'lucide-react'

const Library = () => {
  return (
    <>
          <h1 className="font-semibold text-3xl tracking-tighter m-5">Your Library</h1>
          <ul className="flex items-center gap-6 m-10 font-mono">
            <li className='hover:text-primary cursor-pointer hover:underline'>Your lists</li>
            <li className='hover:text-primary cursor-pointer hover:underline'>Saved lists</li>
            <li className='hover:text-primary cursor-pointer hover:underline'>Reading history</li>
            <li className='hover:text-primary cursor-pointer hover:underline'>Responses</li>
          </ul>
    </>
  )
}

export default Library