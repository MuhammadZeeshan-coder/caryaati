import React from 'react'
import Image from 'next/image'
import logo from '../../../../public/logo.png'
import Navitems from '../Shared/Navitems'
import ButtonOne from '../Shared/ButtonOne'

const Navbar = () => {
  return (
    <nav className='flex items-center justify-around container mx-auto bg-white py-1 shadow-md sticky top-0 z-50'>
        <div>
            <a href="">
              <Image src={logo} alt="Picture of the author" width={80} height={80} />
            </a>
        </div>
        <div>
           <ul className='flex items-center gap-6'>
            <Navitems text="Demo videos" />
            <Navitems text="Features" />
            <Navitems text="Videos" />
            <Navitems text="Pricing" />
            <Navitems text="Contact Us" />
            <Navitems text="Rent a Car" />
           </ul>
        </div>
        <div>
            <ButtonOne text='Get Demo' />
        </div>
    </nav>
  )
}

export default Navbar
