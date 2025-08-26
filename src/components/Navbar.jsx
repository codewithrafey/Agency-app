import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeToggleBtn from './ThemeToggleBtn'
import { motion } from "motion/react"

function Navbar({theme, setTheme}) {
    const [menuOpen, setMenuOpen] = useState(false)
  return (
    <motion.div
    initial={{ y: -50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
     className={`flex justify-between items-center px-4 sm:px-12 md:px-24 lg:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium ${theme === 'light' ? 'bg-white/50' : 'bg-gray-900/70'}`}>
        
        <img src={theme === 'dark' ? assets.logo_dark : assets.logo } className='w-32 sm:w-40' alt="" />

        <div className={`${theme === 'light' ? 'text-gray-700' : 'text-white'} sm:text-sm ${!menuOpen ? 'max-sm:w-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>

            <img src={assets.close_icon} onClick={() => {setMenuOpen(false)}} className='w-5 absolute top-4 right-4 sm:hidden' alt="" />
            <a href="#" onClick={() => {setMenuOpen(false)}} className='sm:hover:border-b'>Home</a>
            <a href="#services" onClick={() => {setMenuOpen(false)}} className='sm:hover:border-b'>Services</a>
            <a href="#our-work" onClick={() => {setMenuOpen(false)}} className='sm:hover:border-b'>Our Work</a>
            <a href="#contact-us" onClick={() => {setMenuOpen(false)}} className='sm:hover:border-b'>Contact Us</a>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
            <img onClick={() => {setMenuOpen(true)}} src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} className='w-8 sm:hidden' alt="" />

            <ThemeToggleBtn theme={theme} setTheme={setTheme} />

            <a href="#contact-us" className='text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full hover:scale-105 transition-all'>
                Connect <img src={assets.arrow_icon} width={14} alt="" />
            </a>
        </div>
    </motion.div>
  )
}

export default Navbar