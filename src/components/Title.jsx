import React from 'react'
import { motion } from "motion/react"

function Title({title, desc, theme}) {
  return (
    <div className='reletive z-10 flex flex-col items-center gap-7'>
        <motion.h2
        initial={{y: 30, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.6}}
        viewport={{once: true}}
         className={`text-3xl sm:text-5xl font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-700' }`}>{title}</motion.h2>
        <motion.p
        initial={{y: 20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.5, delay: 0.2}}
        viewport={{once: true}}
         className={`max-w-lg text-center  mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-500' }`}>{desc}</motion.p>
    </div>
  )
}

export default Title