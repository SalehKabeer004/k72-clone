import React from 'react'

const HomeVideo = () => {
  return (
    <div className='h-full w-full flex items-center justify-center' >
        <video className='h-full w-full object-cover' autoPlay loop muted src="/home-video.mp4"></video>
    </div>
  )
}

export default HomeVideo