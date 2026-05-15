import React from 'react'

type ButtonOneProps = {
  text: string
}

const ButtonOne = ({ text }: ButtonOneProps) => {
  return (
   <button>
     {text}
   </button>
  )
}

export default ButtonOne
