import React from 'react'

const OurStory = () => {
  return (
    <>
    <div className='min-h-screen mx-auto p-10'>
      <div className='flex gap-3'>
      <img src='/images/Book.png' className='size-10'/>
      <h1 className='text-4xl font-semibold font-sans'>TableTalk</h1></div>
      <h2 className='text-3xl font-semibold text-center m-5'>Our Story</h2>
    
      <p className='text-xl text-primary tracking-tight m-5 font-mono'>"It all started the way most great ideas do — 
        with a random conversation that went on way too long.
        What began as casual banter among friends turned into Table Talk, a place where thoughts, opinions,
        and stories get served with a side of humor and zero pretension.</p>

        <p className='text-xl text-primary m-5 font-mono'>Here, nothing’s too small or too ridiculous to 
          bring to the table. From hot takes and half-baked 
          theories to those late-night conversations that somehow get way too deep
           — we’re putting it all out there.</p>

        <p className='text-xl text-primary m-5 font-mono'>Table Talk isn’t about being experts or 
          preaching truths. It’s about sharing perspectives, 
        laughing at ourselves, and maybe learning something along the way. So pull up a chair
         — there’s always room for one more at the table. 🍽️"</p>
         </div>
    </>
  )
}

export default OurStory