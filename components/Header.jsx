"use client";

import { motion } from 'framer-motion';
import Image from "next/image"

//  components
import Nav, { sections } from "./Nav"
import MobileNav from "./MobileNav"


const Header = () => {
    return (
        <header className="fixed py-8 xl:py-12 text-white"> 
            <div className="container mx-auto flex justify-between items-center ">
                {/*Logo */}
                <motion.button
                    onClick={() => {
                        const element = document.getElementById("Inicio");
                        if (element) element.scrollIntoView({ behavior: "smooth" });
                    }}
                    whileTap={{ scale: 0.95, rotate: -5 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-4xl font-semibold"
                    >
                    {/*Benjy<span style={{ color: 'var(--color-accent)' }}>.</span>*/}
                    <Image 
                        src="/logo.png" 
                        width={100} 
                        height={100} 
                        alt="Logo"
                    />

                </motion.button>

                {/*deskto nav */}
                <div className="hidden xl:flex items-center gap-8">
                    <Nav/>
                </div>

                {/*mobile nav */}
                <div className="xl:hidden ">
                    <MobileNav/>
                </div>
            </div>
        </header>
    )
}

export default Header