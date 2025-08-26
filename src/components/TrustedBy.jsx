import React from 'react'
import { company_logos } from '../assets/assets'
import { motion } from "motion/react"


function TrustedBy({theme}) {
  return (
    <motion.div
        initial={{y: 30, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.6}}
        viewport={{once: true}}
     className={`${theme === 'light' ? 'bg-white text-gray-700' : 'bg-black text-gray-300'} flex flex-col items-center gap-10 px-4 sm:px-12 md:px-24 lg:px-40 text-center w-full`}>
        <motion.h3
        initial={{y: 20, opacity: 0}}
        whileInView={{y: 0, opacity: 1}}
        transition={{duration: 0.5}}
        viewport={{once: true}}
         className='font-semibold'>Trusted by Leading Companies</motion.h3>

        <motion.div
        initial='hidden'
        whileInView='visible'
        transition={{staggerChildren: 0.1}}
        viewport={{once: true}}
         className="flex justify-center items-center flex-wrap gap-10 mt-4">
            {company_logos.map((logo, index) => {
                return <motion.img
                variants={{
                  hidden: {opacity: 0, y: 10},
                  visible: {opacity: 1, y: 0},
                }}
                transition={{duration: 0.4}}
                key={index} src={logo} className={`max-h-5 sm:max-h-6 ${theme === 'dark' ? 'drop-shadow-2xl' : ''}`} alt="" />
            })}
        </motion.div>
    </motion.div>
  )
}

export default TrustedBy