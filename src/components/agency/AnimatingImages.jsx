// import { useGSAP } from '@gsap/react'
// import gsap from 'gsap'
// import ScrollTrigger from 'gsap/ScrollTrigger'
// import React, { useRef } from 'react'

// const AnimatingImages = () => {

//     const imgArray = [
//         '/src/assets/agencyImages/carl.png',
//         '/src/assets/agencyImages/joel.png',
//         '/src/assets/agencyImages/mechili.png',
//         '/src/assets/agencyImages/mel.png',
//         '/src/assets/agencyImages/oliver.png'
//     ]

//     const imageDivRef = useRef(null)
//     const imgRef = useRef(null)
//     gsap.registerPlugin(ScrollTrigger)

//     useGSAP(function () {
//         gsap.to(imageDivRef.current, {
//             scrollTrigger: {
//                 trigger: imageDivRef.current,
//                 markers: true,
//                 start: 'top 20%',
//                 end: 'top -90%',    
//                 scrub: 1,
//                 pin: true,
//                 pinSpacing: true,
//                 pinReparent: true,
//                 pinType: 'transform',
//                 anticipatePin: 1,
//                 invalidateOnRefresh: true,
//                 onUpdate: function (elem) {
//                     let imgIndex = Math.floor(elem.progress * imgArray.length)
//                     if (imgIndex < 0) imgIndex = 0
//                     if (imgIndex >= imgArray.length) imgIndex = imgArray.length - 1
//                     imgRef.current.src = imgArray[imgIndex]
//                     console.log(imgIndex)
//                 }
//             }
//         })
//     })
//     return (
//         <div ref={imageDivRef} className='absolute top-40 left-[30vw] h-[20vw] w-[15vw] min-h-[200px] min-w-[140px]' >
//             <img ref={imgRef} className='rounded-3xl h-full w-full object-cover' src="/src/assets/agencyImages/carl.png" alt="" />
//         </div>
//     )
// }

// export default AnimatingImages

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

const AnimatingImages = () => {
    const imgArray = [
        '/src/assets/agencyImages/carl.png',
        '/src/assets/agencyImages/joel.png',
        '/src/assets/agencyImages/mechili.png',
        '/src/assets/agencyImages/mel.png',
        '/src/assets/agencyImages/oliver.png'
    ]

    const triggerRef = useRef(null)
    const imgRef = useRef(null)
    gsap.registerPlugin(ScrollTrigger)

    useGSAP(() => {
        // This only handles the image swapping
        ScrollTrigger.create({
            trigger: triggerRef.current,
            start: "top top", 
            end: "bottom bottom",
            scrub: 1,
            onUpdate: (self) => {
                let imgIndex = Math.floor(self.progress * imgArray.length)
                if (imgIndex >= imgArray.length) imgIndex = imgArray.length - 1
                if (imgRef.current) imgRef.current.src = imgArray[imgIndex]
            }
        })
    }, { scope: triggerRef })

    return (
        /* The Wrapper: This stays in the flow and defines the scroll length */
        <div ref={triggerRef} className='relative w-full h-[200vh] pointer-events-none'>
            
            {/* The Sticky Container: This stays "locked" to the screen */}
            <div className='sticky top-0 left-0 h-screen w-full flex items-center justify-center'>
                
                {/* The Image: Adjust these values to position it exactly where you want */}
                <div className='h-[25vw] w-[18vw] min-h-[250px] min-w-[180px] -translate-x-[15vw] -translate-y-[10vh]'>
                    <img 
                        ref={imgRef} 
                        className='rounded-3xl h-full w-full object-cover shadow-2xl pointer-events-auto' 
                        src={imgArray[0]} 
                        alt="Agency Team" 
                    />
                </div>

            </div>
        </div>
    )
}

export default AnimatingImages