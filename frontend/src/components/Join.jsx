import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail } from "lucide-react";
import { X } from 'lucide-react';


const Join = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className='font-serif m-20 max-w-3xl mx-auto py-8 bg-primary/10 border border-primary/30 rounded-lg shadow-md relative'>
        <X className='absolute top-4 right-4 cursor-pointer hover:text-primary transition' 
          onClick={() => navigate('/')} />
        <div className='flex flex-col items-center space-y-5 p-6'>
          <h1 className='text-3xl text-center'>Join Table Talk.</h1>
          <button className='btn rounded-full hover:text-primary'>
            <img src='/images/Google.png' className='size-5'/> Sign up with Google
          </button>
          <button className='btn rounded-full hover:text-primary'>
            <Mail /> Sign up with Email
          </button>
          <p>Already have an account?</p>
          <Link 
            className='underline animate-pulse text-primary hover:text-black' 
            to='/signIn'>
            Sign In
          </Link>
          <p className='tracking-wide text-gray-500 font-thin'>
            By clicking "Sign up", you accept TableTalk's{' '}
            <Link className='underline text-black hover:text-primary' to='/terms'>Terms of Service</Link> 
            {' '}and{' '}
            <Link className='underline text-black hover:text-primary' to='/policy'>Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </>
  )
}

export default Join