import React, { useRef, useContext, useState, useEffect } from 'react'
import { NavMenuContext } from '../../context/NavContext'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const NavBar = () => {

  const { navOpen, setNavOpen } = useContext(NavMenuContext)
  const navGreenRef = useRef(null)

  const currentPath = useLocation().pathname
  const [logoColor, setLogoColor] = useState('white')
  const [navPosition, setNavPosition] = useState('sticky')

  const navbarRef = useRef(null)

  useEffect(() => {
    if (currentPath === '/') {
      setLogoColor('white')
      setNavPosition('fixed')
    } else {
      setLogoColor('black')
      setNavPosition('sticky')
    }


  }, [currentPath])



  return (
    <div className={` ${navPosition} z-100 top-0 left-0 w-full h-12 flex justify-between items-center`} >
      <Link to='/' className='p-2 mt-4' >
        <svg className='w-28' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
          <path fill={logoColor} fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
        </svg>
      </Link>
      <div

        onClick={() => { setNavOpen(true) }}

        onMouseEnter={() => {
          navGreenRef.current.style.height = '100%'
        }}

        onMouseLeave={() => {
          navGreenRef.current.style.height = '0%'
        }

        } className='relative group cursor-pointer h-full lg:w-60 w-30 bg-black' >
        <div className="navOpenButton absolute top-4.5 right-4 flex flex-col items-end gap-1.5 z-1200">
          <div className="line1 group-hover:bg-[#111] bg-white h-[1px] w-[60px] "></div>
          <div className="line2 group-hover:bg-[#111] bg-white h-[1px] w-6 "></div>
        </div>
        <div ref={navGreenRef} className='absolute transition-all bg-[#D3FD50] w-full ' ></div>

      </div>
    </div>
  )
}

export default NavBar