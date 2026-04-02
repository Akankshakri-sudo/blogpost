import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className="mx-8 sm:mx-16 xl:mx-24 relative flex flex-col items-center">
      <div className='text-center mt-20 mb-8 flex flex-col items-center'>

        {/* Badge */}
        <div className='inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 rounded-full text-sm text-primary'>
          <p>New: AI feature integrated</p>
          <img src={assets.star_icon} className='w-4' alt="" />
        </div>

        {/* Heading */}
        <h1 className='text-3xl sm:text-5xl font-semibold sm:leading-16 text-gray-700'>
          Your own <span className='text-primary'>blogging</span> <br /> platform.
        </h1>

        {/* Paragraph - Added mb-12 for significant space below */}
        <p className='mt-6 mb-12 max-w-2xl mx-auto text-center max-sm:text-xs text-gray-500'>
          This is your space to think out loud, to share what matters, and to write without filters. Whether it's one word or a thousand, your story starts right here.
        </p>

        {/* Search Form - Fixed the button and layout */}
        <form className='flex items-center justify-between w-full max-w-[500px] mx-auto border border-gray-300 bg-white rounded shadow-md overflow-hidden'>
          <input 
            type="text" 
            placeholder="Search for blogs..." 
            required 
            className="w-full pl-4 outline-none text-gray-600 py-3" 
          />
          <button 
            type='submit' 
            className='bg-primary text-white px-10 py-3 hover:bg-opacity-90 transition-all cursor-pointer whitespace-nowrap active:scale-95'
          >
            Search
          </button>
        </form>

      </div>
      <img src={assets.gradientBackground} className="absolute -top-50 -z-1 opacity-50" alt="" />
    </div>
  )
}

export default Header