import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <header className='bg-base-300 border-b border-base-content/10'>
      <div className='mx-auto max-w-6xl p-4'>
        <div className="flex items-center justify-between px-5">
          <h1 className="font-bold text-3xl tracking-tighter">Table Talk</h1>
          <div className="flex items-center gap-5">
            <Link to="/ourStory" className="btn btn-ghost">Our Story</Link>
            <Link to="/display" className="btn btn-ghost">Membership</Link>
            <Link to="/stories" className="btn btn-ghost">Write</Link>
            <Link to="/signIn" className="btn btn-ghost">Sign In</Link>
            <Link to="/join" className="btn btn-outline">Get Started</Link>
          </div>
        </div>
      </div>
    </header>
    </>
  )
}

export default Navbar