import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import React, { useContext, useRef } from 'react'
import { NavMenuContext } from '../../context/NavContext'
import { Link } from 'react-router-dom'

const FullScreenNav = () => {

    const { navOpen, setNavOpen } = useContext(NavMenuContext)
    // console.log(navOpen)

    const fullScreenNav = useRef(null)
    const stairsRef = useRef(null)
    const fullScreenNavLinks = useRef(null)

    useGSAP(() => {
        // 1. Pehle se bani hui purani animations ko clear karein
        gsap.set('.stairing', { y: '0%', height: '0%' });

        const tl = gsap.timeline({ paused: true });

        // 2. Stairs container ko show karein
        tl.set(stairsRef.current, { display: 'block' });
        tl.set('#fullScreenNav', { opacity: 0 }); // Nav links ko pehle hide karein
        // 3. Stairs ko upar se niche laayein
        tl.to('.stairing', {
            height: '100%',
            duration: 0.3,
            stagger: {
                amount: -0.2
            },
            // ease: "power2.out"
        });
        tl.set('#fullScreenNav', { opacity: 1 });
        // 4. Stairs ko poora niche slide kar dein
        tl.to('.stairing', {
            y: '100%',
            duration: 0.3,
            stagger: {
                amount: -0.2
            },
            // ease: "power2.in",
            // Jab stairs niche chali jayein, unhe wapis reset kar dein (Hidden state mein)
            onComplete: () => {
                gsap.set(stairsRef.current, { display: 'none' });
                gsap.set('.stairing', { y: '0%', height: '0%' });
            }
        });


        if (navOpen) {
            fullScreenNav.current.style.display = 'block';
            document.body.style.overflow = 'hidden';
            tl.play(0); // '0' ka matlab hai animation bilkul shuru se chalegi
        } else {
            // Reverse karne ke bajaye direct hide kar dein ya reverse logic ko manage karein
            fullScreenNav.current.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

    }, [navOpen]);


    return (

        <div ref={fullScreenNav} className='sticky top-0 z-999 w-full'>
            {/* Stairs Animation */}
            <div ref={stairsRef} className='h-screen w-full absolute top-0 z-99999  overflow-x-hidden'>
                <div className='stairs h-full w-full flex' >
                    <div className='stairing bg-[#111] h-full w-1/5'></div>
                    <div className='stairing bg-[#111] h-full w-1/5'></div>
                    <div className='stairing bg-[#111] h-full w-1/5'></div>
                    <div className='stairing bg-[#111] h-full w-1/5'></div>
                    <div className='stairing bg-[#111] h-full w-1/5'></div>
                </div>
            </div>
            {/* Nav Content */}

            <div id='fullScreenNav' className=' text-white  h-screen flex flex-col justify-center w-full absolute z-9999 top-0 bg-[#111] overflow-hidden'>

                <Link to='/' onClick={() => setNavOpen(false)} className='p-2 absolute top-0 left-0' >
                    <svg className='w-28' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                        <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
                </Link>

                  
                <div onClick={() => setNavOpen(false)} className='navCloseButton absolute right-0 top-0 w-[10vw] h-[10vw] cursor-pointer z-9999 group' >
                    <div className='absolute  rotate-46 origin-left left-[4vw] w-0.5 h-[10vw] bg-white group-hover:bg-[#D3FD50]' ></div>
                    <div className='absolute -rotate-46 origin-right left-[4vw] w-0.5 h-[10vw] bg-white group-hover:bg-[#D3FD50]' ></div>
                </div>

                <div ref={fullScreenNavLinks} >
                    <div className='link relative border-t-1 border-white' >
                        <h1 className='font-[font-2] text-[8vw] text-center leading-[8vw] pt-[1vw] uppercase ' >home</h1>
                        <Link onClick={() => setNavOpen(false)} to='/' className='absolute marquee bg-[#D3FD50] text-white flex gap-3 top-0 left-0' >
                            <div className=' moveX flex items-center gap-3' >
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <img className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/src/assets/projectImages/cheez.png" alt="" />
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <video autoPlay loop muted className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/home-video.mp4" alt="" />
                            </div>
                            <div className=' moveX flex items-center gap-3' >
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <img className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/src/assets/projectImages/cheez.png" alt="" />
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <video autoPlay loop muted className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/home-video.mp4" alt="" />
                            </div>
                        </Link>
                    </div>
                    <div className='link relative border-t-1 border-white ' >
                        <h1 className='font-[font-2] text-[8vw] text-center leading-[8vw] pt-[1vw]  uppercase ' >projects</h1>
                        <Link onClick={() => setNavOpen(false)} to='/projects' className='absolute marquee bg-[#D3FD50] text-white flex gap-3 top-0 left-0' >
                            <div className=' moveX flex items-center gap-3' >
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <video autoPlay loop muted className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/home-video.mp4" alt="" />
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <img className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/src/assets/projectImages/glass.png" alt="" />
                            </div>
                            <div className=' moveX flex items-center gap-3' >
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <video autoPlay loop muted className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/home-video.mp4" alt="" />
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <img className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/src/assets/projectImages/glass.png" alt="" />
                            </div>
                        </Link>
                    </div>
                    <div className='link relative border-t-1 border-white' >
                        <h1 className='font-[font-2] text-[8vw] text-center leading-[8vw] pt-[1vw] uppercase ' >agency</h1>
                        <Link onClick={() => setNavOpen(false)} to='/agency' className='absolute marquee bg-[#D3FD50] text-white flex gap-3 top-0 left-0' >
                            <div className=' moveX flex items-center gap-3' >
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <video autoPlay loop muted className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/home-video.mp4" alt="" />
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <img className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/src/assets/projectImages/cheez.png" alt="" />
                            </div>
                            <div className=' moveX flex items-center gap-3' >
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <video autoPlay loop muted className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/home-video.mp4" alt="" />
                                <h1 className='font-[font-2] text-[8vw] text-[#111] leading-[8vw] pt-[1vw]  uppercase whitespace-nowrap' >see everything</h1>
                                <img className='w-[15vw] h-[6.5vw] shrink-0 object-cover rounded-full ' src="/src/assets/projectImages/cheez.png" alt="" />
                            </div>
                        </Link>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default FullScreenNav