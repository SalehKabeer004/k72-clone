
// import AnimatingImages from "../components/agency/AnimatingImages"

// const Agency = () => {

//   return (
//     <>
//       <AnimatingImages />
//       <div className=' py-1' >
//         <div className='font-[font-2] text-[20vw] text-[#111] leading-[18vw] text-center mt-[50vh]' >SEVEN7Y TWO</div>
//         <div className='font-[font-2] indent-28 md:text-[4vw] text-2xl text-[#111] md:leading-[4vw] leading-5.5 md:pl-[40vw] p-3' >
//           We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.
//         </div>

//       </div>
//     </>
//   )
// }

// export default Agency

import AnimatingImages from "../components/agency/AnimatingImages"

const Agency = () => {
  return (
    <div className='relative w-full bg-white'>
      
      {/* 1. The Animation Layer */}
      <AnimatingImages />

      {/* 2. The Text Content Layer */}
      {/* We use a negative margin to pull the text into the 200vh scroll zone */}
      <div className='relative z-10 -mt-[180vh]  pointer-events-none'>
        
        <div className='font-[font-2] text-[20vw] text-[#111] leading-[18vw] text-center'>
            SEVEN7Y TWO
        </div>
        
        <div className='font-[font-2] mt-20 indent-28 md:text-[4vw] text-2xl text-[#111] md:leading-[4vw] leading-5.5 md:pl-[40vw] p-3 max-w-[90%] pointer-events-auto'>
          We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. 
          A brand is a living thing, with values, a personality and a story.
        </div>

      </div>
    </div>
  )
}

export default Agency