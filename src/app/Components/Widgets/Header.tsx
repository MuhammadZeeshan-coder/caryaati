import React from 'react'
import Image from 'next/image'
import HeaderImg from '../../../../public/header.png'
import HeaderBox from '../Shared/HeaderBox'

const Header = () => {
  return (
    <header
      className="w-full gap-30 h-160 flex justify-center items-center ps-20">
      <div>
        <h1 className='text-6xl font-bold leading-15 text-gray-800'>
          Rent your Car in Dubai with <span className='text-(--yellow)'>Caryaati</span>
        </h1>
        <p className='text-xl mt-4 text-gray-600'>
          Get Your Car Hire Software Dashboard Ready in Just 30 Minutes
        </p>
        <div className='flex gap-0 border-s mt-7'>
          <HeaderBox h4="50+" text="Car Brands" />
          <HeaderBox h4="10k+" text="Clients" />
        </div>
      </div>
      <div>
        <Image src={HeaderImg} alt="Picture of the author" width={1000} height={900} />
      </div>
    </header>
  )
}

export default Header