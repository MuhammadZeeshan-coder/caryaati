import React from 'react'

type ButtonOneProps = {
  text: string
}

const ButtonOne = ({ text }: ButtonOneProps) => {
  return (
   <button className='bg-(--yellow) px-5 py-2 rounded-md text-white'>
     {text}
   </button>
  )
}

export default ButtonOne
