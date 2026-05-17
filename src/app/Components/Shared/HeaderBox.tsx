import React from 'react'

const HeaderBox = (props) => {
  return (
    <div className='border-e w-30 py-3 px-3 text-center '>
        <h4 className='text-3xl font-bold'>
          {props.h4}
        </h4>
        <p className='font-medium'>
            {props.text}
        </p>
    </div>
  )
}

export default HeaderBox