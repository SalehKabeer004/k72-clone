import React from 'react'
import HomeVideo from '../components/home/HomeVideo'
import HomeTopText from '../components/home/HomeTopText' 
import HomeBottomText from '../components/home/HomeBottomText' 
import HomeMiddleText from '../components/home/HomeMiddleText'

const Home = () => {
  return (
    <div className='w-full' >
    <div className='fixed top-0 h-full w-screen'>
      <HomeVideo />
    </div>
    <div className='relative h-screen w-screen flex flex-col gap-2 justify-end items-center'>
      <HomeTopText />
      <HomeMiddleText />
      <HomeBottomText />  
    </div>
    </div>
  )
}

export default Home