import React from 'react'

const Profile = () => {
  return (
    <>
    <div>
      <h1 className='text-3xl font-semibold tracking-tighter m-5'>My Profile</h1>
        <h1>Blair</h1>
        <img src='/images/F1.jpg' className='size-40 object-cover rounded-full'/>
        <p className='text-primary hover:underline'>Edit Profile</p>
      </div>
    </>
  )
}

export default Profile