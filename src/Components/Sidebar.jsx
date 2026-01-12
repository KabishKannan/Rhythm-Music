import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

export const Sidebar = () => {
  const nav = useNavigate()

  return (
    <div className='w-[25%] h-full p-2 flex flex-col gap-2 text-white'>

      <div className='bg-[#121212] h-[15%] rounded flex flex-col justify-around'>
        
        <div
          onClick={() => nav('/')}
          className='flex items-center gap-3 pl-8 cursor-pointer'
        >
          <img className='w-6' src={assets.home_icon} alt="home" />
          <p className='font-bold'>Home</p>
        </div>

        <div
          onClick={() => nav('/search')}
          className='flex items-center gap-3 pl-8 cursor-pointer'
        >
          <img className='w-6' src={assets.search_icon} alt="search" />
          <p className='font-bold'>Search</p>
        </div>

      </div>

      <div className='bg-[#121212] h-[85%] rounded'>
        <div className='p-4 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <img className='w-8' src={assets.stack_icon} alt="library" />
            <p className='font-semibold'>Your Library</p>
          </div>
          <div className='flex items-center gap-3'>
            <img className='w-5' src={assets.arrow_icon} alt="" />
            <img className='w-5' src={assets.plus_icon} alt="" />
          </div>
        </div>

        <div className='p-4 bg-[#242424] m-2 rounded font-semibold'>
          <h1>Create Your first Playlist</h1>
          <p className='font-light'>it's easy we will help you</p>
          <button className='px-4 py-1.5 bg-white text-black rounded-full mt-4'>
            Create Playlist
          </button>
        </div>

        <div className='p-4 bg-[#242424] m-2 rounded font-semibold'>
          <h1>Find some podcasts to Follow</h1>
          <p className='font-light'>We will update on new episodes</p>
          <button className='px-4 py-1.5 bg-white text-black rounded-full mt-4'>
            Browse Podcasts
          </button>
        </div>
      </div>

    </div>
  )
}
