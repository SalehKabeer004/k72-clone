import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import ProjectCard from '../components/projects/ProjectCard'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'



gsap.registerPlugin(ScrollTrigger)

const Projects = () => {

  const projectsList = [
    {
      img: '/assets/projectImages/bag.png',
      link: '#'
    },
    {
      img: '/assets/projectImages/biker.png',
      link: '#'
    },
    {
      img: '/assets/projectImages/cheez.png',
      link: '#'
    },
    {
      img: '/assets/projectImages/derink.png',
      link: '#'
    },
    {
      img: '/assets/projectImages/glass.png',
      link: '#'
    },
    {
      img: '/assets/projectImages/shirts.png',
      link: '#'
    },
    {
      img: '/assets/projectImages/bag.png',
      link: '#'
    },
    {
      img: '/assets/projectImages/biker.png',
      link: '#'
    },
  ]

  const container = useRef(null); // Ref for the parent container


  useGSAP(() => {
  const rows = gsap.utils.toArray('.project-row');

  rows.forEach((row) => {
    gsap.fromTo(row, 
      { height: '80px' }, 
      {
        height: '400px',    
        ease: "none",       
        scrollTrigger: {
          trigger: row,
          start: "top 100%", 
          end: "top 30%",   
          scrub: 2,         
          markers: false,
          invalidateOnRefresh: true, 
          onComplete: () => ScrollTrigger.refresh(),
        }
      }
    );
  });
}, { scope: container });

  return (
    <div ref={container}>
      <div className='' >
        <div className=' md:pt-[52vh] pt-[24vh]' >
          <div className='relative inline text-[#111] text-[14vw] leading-1 font-bold font-[font-2] uppercase' >Projects
            <div className='absolute -top-2 -right-11 text-[#111] bg-[#D3FD50] text-5xl font-[font-2] p-2 leading-6.5 pt-4 ' >{projectsList.length}</div>
          </div>

        </div>

      </div>

      <div className='projects-grid grid md:grid-cols-2 p-2 gap-3'>
        {projectsList.map((project, index) => (
          <div key={index} className='project-row flex md:flex-row flex-col gap-2 mt-2 h-[80px] overflow-hidden'>
            <ProjectCard props={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
export default Projects

