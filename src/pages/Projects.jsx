import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import ProjectCard from '../components/projects/ProjectCard'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'



gsap.registerPlugin(ScrollTrigger)

const Projects = () => {

  const projectsList = [
    {
      img: '/src/assets/projectImages/bag.png',
      link: '#'
    },
    {
      img: '/src/assets/projectImages/biker.png',
      link: '#'
    },
    {
      img: '/src/assets/projectImages/cheez.png',
      link: '#'
    },
    {
      img: '/src/assets/projectImages/derink.png',
      link: '#'
    },
    {
      img: '/src/assets/projectImages/glass.png',
      link: '#'
    },
    {
      img: '/src/assets/projectImages/shirts.png',
      link: '#'
    },
    {
      img: '/src/assets/projectImages/bag.png',
      link: '#'
    },
    {
      img: '/src/assets/projectImages/biker.png',
      link: '#'
    },
  ]

  const container = useRef(null); // Ref for the parent container

  useGSAP(() => {
    const rows = gsap.utils.toArray('.project-row');

    rows.forEach((row) => {
      ScrollTrigger.create({
        trigger: row,
        start: "top 80%",
        end: "top 20%",

        // onToggle fires whenever you enter or leave the start/end zone
        onToggle: (self) => {
          if (self.isActive) {
            // If this row is in the zone, expand it
            gsap.to(row, {
              height: '400px',
              duration: 1,
              ease: "power2.out"
            });
          } else {
            // If it leaves the zone, shrink it
            gsap.to(row, {
              height: '200px',
              duration: 1,
              ease: "power2.out"
            });
          }
        },
        markers: false // You will see the markers are still close, but 
        // they will only trigger one at a time as they hit the 70% mark.
      });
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
          <div key={index} className='project-row flex md:flex-row flex-col gap-2 mt-2 h-[400px] overflow-hidden'>
            <ProjectCard props={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
export default Projects

