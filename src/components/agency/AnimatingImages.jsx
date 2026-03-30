import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

const AnimatingImages = () => {
    const imgArray = [
        '/assets/agencyImages/carl.png',
        '/assets/agencyImages/joel.png',
        '/assets/agencyImages/mechili.png',
        '/assets/agencyImages/mel.png',
        '/assets/agencyImages/oliver.png'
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