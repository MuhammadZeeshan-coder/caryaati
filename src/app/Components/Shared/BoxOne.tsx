import React from 'react'
import Image from 'next/image'

const BoxOne = (props) => {
  return (
    <div className='bg-white rounded-lg shadow-md p-6 w-sm text-center'>
        <div className='flex justify-center items-center'>
            <Image src={props.img} alt={props.heading} className='w-20 h-20' />
        </div>
        <div>
            <h3 className='text-xl font-semibold text-gray-800 mt-4'>{props.heading}</h3>
            <p className='text-gray-600 mt-2'>{props.text}</p>
        </div>
    </div>
  )
}

export default BoxOne