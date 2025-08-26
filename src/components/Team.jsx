import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'
import { motion } from "motion/react"


function Team({theme}) {
  return (
    <motion.div
        initial='hidden'
        whileInView='visible'
        viewport={{once: true}}
     id='our-team' className={`flex flex-col items-center justify-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 ${theme === 'dark' ? 'bg-black text-gray-300' : 'bg-white text-gray-900'}`}>

                <Title theme={theme} title={'Meet the team'} desc={'A passionate team of digital experts dedicated to your brands success.'} />

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {teamData.map((team, index) => {
                        return (
                            <motion.div
                                    initial={{y: 20, opacity: 0}}
                                    whileInView={{y: 0, opacity: 1}}
                                    transition={{duration: 0.4, delay: index * 0.1}}
                                    viewport={{once: true}}

                             key={index} className={`flex max-sm:flex-col items-center gap-5 p-4 rounded-xl hover:scale-102 transition-all duration-300 border shadow-xl ${theme === 'dark' ? 'bg-gray-900 border-gray-700 shadow-white/5' : 'bg-white shadow-gray-100 border-gray-100'}`}>
                                <img className='w-12 h-12 rounded-full' src={team.image} alt="" />
                                <div className="flex-1 ">
                                    <h3 className='font-bold text-lg'>{team.name}</h3>
                                    <p className='text-xs opacity-60'>{team.title}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

    </motion.div>
  )
}

export default Team