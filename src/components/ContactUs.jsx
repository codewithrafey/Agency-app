import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { toast } from 'react-hot-toast'; 
import { data } from 'autoprefixer';
import { motion } from "motion/react"


function ContactUs({theme}) {
    const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    formData.append("access_key", "a88444c6-5617-49e6-95f2-92da9a5185f9");

    try { 
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      toast.error(data.message);
    }
    } catch (error) {
      toast.error(data.message);
    }


  };

  return (
    <motion.div
        initial='hidden'
        whileInView='visible'
        viewport={{once: true}}
        transition={{staggerChildren: 0.2}}
     id='contact-us' className={`flex flex-col items-center justify-center gap-7 px-4 sm:px-12 md:px-24 lg:px-40 pt-30  ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>

                <Title theme={theme} title={'Reach out to us'} desc={'From strategy to execution, we craft digital solutions that move your business forward.'} />

                <motion.form
                initial={{y: 30, opacity: 0}}
                whileInView={{y: 0, opacity: 1}}
                transition={{duration: 0.5, delay: 0.4}}
                viewport={{once: true}}
                 onSubmit={onSubmit} className={'grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'}>
                    <div className="">
                        <p className='mb-2 text-sm font-medium'>Your name</p>
                        <div className={`flex pl-3 rounded-lg border ${theme === 'dark'  ? 'border-gray-600 placeholder-gray-400' : 'border-gray-300' }`}>
                            <img src={assets.person_icon} alt="" />
                        <input name='name' type="text" placeholder='Enter your name' className='p-3 w-full text-sm outline-none' required />
                        </div>
                    </div>
                    <div className="">
                        <p className='mb-2 text-sm font-medium'>Email id</p>
                        <div className={`flex pl-3 rounded-lg border ${theme === 'dark'  ? 'border-gray-600 placeholder-gray-400' : 'border-gray-300' }`}>
                            <img src={assets.email_icon} alt="" />
                        <input name='email' type="email" placeholder='Enter your email' className='p-3 w-full text-sm outline-none' required />
                        </div>
                    </div>
                    <div className="sm:col-span-2">
                        <p className='mb-2 text-sm font-medium'>Email id</p>
                        <textarea name='message' rows={8} placeholder='Enter your message' required className={`w-full p-3 text-sm outline-none rounded-lg border ${theme === 'dark'  ? 'border-gray-600 placeholder-gray-400' : 'border-gray-300' }`}></textarea>
                    </div>
                    <button type='submit' className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'>
                        Submit <img src={assets.arrow_icon} width={15} alt="" />
                    </button>
                </motion.form>

    </motion.div>
  )
}

export default ContactUs