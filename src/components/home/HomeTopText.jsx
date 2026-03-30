import Video from './HomeVideo'

const HomeTopText = () => {
  return (
    <div className='font-[font-1] sm:text-[9vw] sm:leading-[8vw]  text-[12vw] leading-[11vw] pt-5 text-center text-white' >
      <div className=' uppercase' >The spark for</div>
      <div className=' uppercase flex justify-center items-center' >all
        <div className='flex items-center sm:h-[7.3vw] sm:w-[16vw] h-[9.5vw] sm:-mt-3 mt-0 rounded-full overflow-hidden -mt-5' ><Video /></div>
        things</div>
      <div className=' uppercase'>creative</div>
    </div>
  )
}

export default HomeTopText