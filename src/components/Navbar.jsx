import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-slate-700 text-white py-2'>
        <div className="logo">
             <span className="font-bold text-xl">iTask</span>
        </div>
        <ul className="flex gap-8 mx-9">
            <li className='cursor-pointer hover:font-bold transition-all'>home</li>
            <li className='cursor-pointer hover:font-bold transition-all' >your Tasks</li>
            <li></li>
        </ul>
    </nav>
  )
}

export default Navbar