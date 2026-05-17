import React from 'react'

type NavitemsProps = {
  text: string
}

const Navitems = ({ text }: NavitemsProps) => {
  return (
    <li className='text-black font-semibold duration-300 hover:text-(--yellow) relative after:content-[""] after:absolute after:w-0 after:h-0.5 after:left-0 after:bottom-0 after:bg-(--yellow) after:transition-all hover:after:w-full'>
      <a href="">
        {text}
      </a>
    </li>
  )
}

export default Navitems