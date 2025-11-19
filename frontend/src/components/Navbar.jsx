import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white'>
            <div className="flex justify-between items-center px-10 h-14">

                <div className="logo font-bold text-white text-2xl">
                    <span className="text-green-500">&lt;</span>Key<span className="text-green-500">Vault/&gt;</span>
                </div>

                <ul className='flex gap-5'>
                    <li className='hover:font-bold'><a target='_blank' href="https://dhananjay-tailor.vercel.app/">About</a></li>
                    <li className='hover:font-bold'><a target='_blank' href="https://dhananjay-tailor.vercel.app/#contact">Contact</a></li>
                </ul>

            </div>
        </nav>
    )
}

export default Navbar