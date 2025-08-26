import React, { useEffect } from 'react'
import assets from '../assets/assets'

function ThemeToggleBtn({theme, setTheme}) {

    useEffect(() => {
        if(theme==='dark'){
            document.documentElement.classList.add('dark')
        }
        else{
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    },[theme])

  return (
    <div>
        {theme === 'dark' ? (
            <img onClick={()=>{setTheme('light')}} src={assets.sun_icon} className='size-8 p-1.5 border border-gray-500 rounded-full' alt="" />
        ) : (
            <img onClick={()=>{setTheme('dark')}} src={assets.moon_icon} className='size-8 p-1.5 border border-black rounded-full' alt="" />
        )}
    </div>
  )
}

export default ThemeToggleBtn