import React from 'react'

const Header = () => {
  return (
    <div className='flex w-[100%] h-[70px] bg-blue-950 text-white justify-around '>
      <div className='p-3 font-bold text-4xl'>
        <h1><span className='text-white text-4xl'>&lt;</span>Pass<span className='text-blue-600 text-4xl'>OP</span><span className='text-blue-600 text-4xl'>/&gt;</span></h1>
      </div>
      <div>
        <button className='bg-blue-800 mt-2 rounded-xl text-white flex justify-center items-center w-[180px] gap-1'>
        <lord-icon className="px-2 font-bold"
    src="https://cdn.lordicon.com/jjxzcivr.json"
    trigger="hover"
    colors="primary:#ffffff,secondary:#ffffff"
    style={{width:"50px" , height:"50px"}}>
</lord-icon> <span className='text-2xl font-bold px-3'>GitHub</span></button>
      </div>
    </div>
  )
}

export default Header
