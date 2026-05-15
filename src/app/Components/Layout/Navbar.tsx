import React from 'react'
import Image from 'next/image'
import logo from '../../../../public/logo.png'
import Navitems from '../Shared/Navitems'
import ButtonOne from '../Shared/ButtonOne'

const Navbar = () => {
  return (
    <nav>
        <div>
            <Image src={logo} alt="Picture of the author" />
        </div>
        <div>
           <ul>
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
