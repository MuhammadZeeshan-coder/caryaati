import React from 'react'

type NavitemsProps = {
  text: string
}

const Navitems = ({ text }: NavitemsProps) => {
  return (
    <li className='text-black'>
      <a href="">
        {text}
      </a>
    </li>
  )
}

export default Navitems