import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const StairsAnimation = (props) => {

    const currentPath = useLocation().pathname
    // console.log(currentPath)

    const stairsRef = useRef(null)
    const pageRef = useRef(null)

    useGSAP(function () {

        const tl = gsap.timeline()

        tl.to(stairsRef.current, {
            delay: -0.9,
            display: 'block',
        })
        tl.from('.stair', {
            height: 0,
            stagger: {
                amount: -0.3
            }
        })
        tl.to('.stair', {
            y: '100%',
            stagger: {
                amount: -0.3
            }
        })
        tl.to(stairsRef.current, {
            display: 'none',
        })
        tl.to('.stair', {
            y: '0%'
        })

        gsap.from(pageRef.current, {
            opacity: 0.5,
            // delay: 4,
            // duration: 2,
            scale: 1.8
        })
    }, [currentPath])

    // console.log(props.children)

    return (
        <>
            <div ref={stairsRef}>
                <div className='stairs fixed h-screen w-screen top-0 flex overflow-x-hidden z-10' >
                    <div className='stair bg-black h-full w-1/5'></div>
                    <div className='stair bg-black h-full w-1/5'></div>
                    <div className='stair bg-black h-full w-1/5'></div>
                    <div className='stair bg-black h-full w-1/5'></div>
                    <div className='stair bg-black h-full w-1/5'></div>
                </div>
            </div>
            <div className='app'  ref={pageRef} >
                {props.children}
            </div>
        </>
    )
}

export default StairsAnimation