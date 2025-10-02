import React from 'react'
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
   const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/display");
  };
 
  return (
    <>
      <div className='flex flex-col items-center justify-center p-5'>
        <h1 className='text-4xl font-semibold font-sans'>TableTalk</h1>
         <img className='flex size-28 m-10' src='/images/Book.png' />
         <h2 className='text-3xl font-serif'>Welcome to TableTalk!</h2>
         <p className='font-mono m-5 text-primary'>We need a little more information to 
          finish creating your account.</p>
          <form onSubmit={handleSubmit} className='flex flex-col'>
            <input type='text' placeholder='Enter your full name' className='input input-bordered' required/>
            <button type='submit' className='btn btn-outline mt-5 text-center rounded-full bg-base-100'>
            Create Account
            </button>
            </form>
      </div> 
    </>
  )
}
export default Welcome