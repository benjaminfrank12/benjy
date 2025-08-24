"use client";

//  Components
import ParticlesContainer from "./ParticlesContainer";
import ProjectsBtn from "./ProjectsBtn";
import Avatar from './Avatar'

//  framer motion
import { motion } from "framer-motion";

const Inicio = () => {
    return (
        <section id="Inicio"
        className="h-screen  flex items-center  text-5xl font-extrabold ">
            <div className='bg-[#0a1b40] h-screen w-screen'>
                {/* text */}
                <div className='w-full h-full '>
                    <div className='text-center flex flex-col justify-center xl:pt-40 xl:text-left
                    h-full container mx-auto'>
                        {/* title */}
                        <h1 className='h1 text-white'>
                            Transforming Ideas <br /> Into{' '}
                            <span className='text-red-600'>Digital Reality</span>
                        </h1>
                        {/* subtitle */}
                        <p className='max-w-sm xl:max-w-xl mx-auto xl:mx-0 mb-10 xl:mb-16 text-white'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
                            nostrum quam reprehenderit vero, tenetur voluptatem nulla aut
                            aspernatur dolores ut.
                        </p>
                        <div className="flex justify-center xl:hidden relative">
                            <ProjectsBtn/>
                        </div>
                        <motion.div
                            initial='hidden'
                            animate='show'
                            exit='hidden'
                            className="hidden xl:flex"
                        >
                            <ProjectsBtn/>
                        </motion.div>
                    </div>
                </div>
                {/* image */}
                <div className="w-screen h-screen absolute right-0 bottom-0 pointer-events-none">
                    {/* bg image */}
                    <div className="bg-none xl:bg-[url('/bg-explosion.png')] xl:bg-cover 
                    xl:bg-right xl:bg-no-repeat w-full h-full absolute mix-blend-color-dodge 
                    translate-z-0 pointer-events-none"></div>
                    {/* particles <div>particles</div>*/}
                    
                    {/* avatar img */}
                    <div>
                        <Avatar /> 
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Inicio