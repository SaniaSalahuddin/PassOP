import React from 'react'

const Footer = () => {
  return (
    <div className='w-[100%] flex flex-col justify-center items-center bg-blue-950 text-white text-2xl py-3'>
      <div className='font-bold'>Made with <span><lord-icon className="py-3"
    src="https://cdn.lordicon.com/rjzlnunf.json"
    trigger="hover"
    colors="primary:#e83a30,secondary:#e83a30"
    style={{width:"45px", height:"45px"}}>
</lord-icon></span> by Sania Salahuddin</div>
<div className='font-semibold text-2xl'>
      Protecting your passwords, one click at a time <span>
        <lord-icon className="py-2"
    src="https://cdn.lordicon.com/fgxwhgfp.json"
    trigger="hover"
    colors="primary:#ffffff,secondary:#ffffff"
    style={{width:"40px", height:"40px"}}>
</lord-icon>
      </span>
</div>
    </div>
  )
}

export default Footer
