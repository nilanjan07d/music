import React, { useContext } from 'react'
import Navbar from './Navbar'
import { songsData } from '../assets/assets'
import { Playercontext } from '../context/Playercontext'
import Songitem from './Songitem'

const Displaymusic = () => {
  const { playWithId } = useContext(Playercontext)

  return (
    <>
      <Navbar />
      <div className='mb-4'>
        <h1 className='my-5 font-bold text-5xl'>All Music</h1>
        <p className='text-gray-400 mb-8'>{songsData.length} songs</p>
        
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4'>
          {songsData.map((item, index) => (
            <Songitem 
              key={index} 
              name={item.name} 
              desc={item.desc} 
              id={item.id} 
              image={item.image}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default Displaymusic