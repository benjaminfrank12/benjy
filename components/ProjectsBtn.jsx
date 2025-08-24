import { HiArrowRight } from 'react-icons/hi2'
import Image from 'next/image'

const ProjectsBtn = () => {
    const scrollToProjects = () => {
        const element = document.getElementById("Proyectos")
        if (element) element.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <div className='mx-auto xl:mx-0'>
            <div
                onClick={scrollToProjects}
                className='relative w-[185px] h-[185px] flex justify-center items-center group cursor-pointer'
            >
                <Image 
                    src="/rounded-text.png"
                    width={141}
                    height={148}
                    alt=''
                    className='animate-spin-slow w-full h-full max-w-[141px] max-h-[148px]'
                />
                <HiArrowRight 
                    className="absolute text-4xl transition-all duration-300 group-hover:translate-x-2"
                />
            </div>
        </div>
    )
}

export default ProjectsBtn
