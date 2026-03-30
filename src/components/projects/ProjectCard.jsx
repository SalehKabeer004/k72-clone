import React from 'react'

const ProjectCard = ({props}) => {
    return (
        <>
        <div onClick={() => window.open(props.link, '_blank')} className={`z-21 h-full relative group cursor-pointer bg-cover bg-center w-full  overflow-hidden transition-all hover:rounded-4xl flex items-center justify-center`}>
            <div className=' z-20 hidden group-hover:block  lg:text-5xl text-[5vw] font-bold leading-4 pt-5 text-white text-center font-[font-2] p-4 rounded-full border-2 border-white uppercase ' >view project</div>
            <img className='z-19 group-hover:brightness-50  absolute w-full h-full object-cover' src={props.img} alt="" />
        </div>
        </>
    )
}

export default ProjectCard