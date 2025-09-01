import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate, useLocation } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation();

  const isMusicPage = location.pathname === '/music';
  const isPodcastPage = location.pathname === '/podcast';

  return (
    <>
    <div className='w-full flex justify-between items-center font-semibold'>
        <div className='flex items-center gap-2'>
            <img onClick={()=>navigate(-1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' src={assets.arrow_left} alt="" />
            <img onClick={()=>navigate(+1)} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' src={assets.arrow_right} alt="" />
        </div>
        <div className='flex items-center gap-4'>
            <p className='bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer'>Explore Premium</p>
            <p className='bg-black py-1 px-4 rounded-2xl text-[15px] cursor-pointer'>Install App</p>
            <p className='bg-purple-500 text-black w-7 h-7 rounded-full flex items-center justify-center'>N</p>
        </div>
    </div>
    <div className='flex items-center gap-2 mt-4'>
  <p onClick={() => navigate('/')} 
    className={`px-4 py-1 rounded-2xl cursor-pointer hover:bg-[#333] ${
      location.pathname === '/' ? 'bg-[#333] text-white' : 'bg-black text-white'
    }`}
  >
    ALL
  </p>

  <p onClick={() => navigate('/music')} 
    className={`px-4 py-1 rounded-2xl cursor-pointer hover:bg-[#333] ${
      isMusicPage ? 'bg-[#333] text-white' : 'bg-black text-white'
    }`}
  >
    Music
  </p>

  <p onClick={() => navigate('/podcast')} 
    className={`px-4 py-1 rounded-2xl cursor-pointer hover:bg-[#333] ${
      isPodcastPage ? 'bg-[#333] text-white' : 'bg-black text-white'
    }`}
  >
    Podcast
  </p>
</div>

    </>
  )
}

export default Navbar