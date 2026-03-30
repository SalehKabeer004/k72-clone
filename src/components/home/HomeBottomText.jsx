import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='pb-3 flex justify-center align-middle gap-4 text-[5.5vw] uppercase  text-white font-[font-1] ' >
      <Link className='border-3 border-white rounded-full px-6 md:leading-[6vw] md:pt-2.5 pt-1.5 hover:text-[#D3FD50] hover:border-[#D3FD50]' to='/agency'>agency</ Link>
      <Link className='border-3 border-white rounded-full px-6 md:leading-[6vw] md:pt-2.5 pt-1.5 hover:text-[#D3FD50] hover:border-[#D3FD50]' to='/projects'>projects</ Link>
    </div>
  )
}

export default HomeBottomText