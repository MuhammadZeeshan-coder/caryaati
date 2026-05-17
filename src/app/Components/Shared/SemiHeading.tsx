import React from 'react'

const SemiHeading = (props) => {
    return (
        <div>
            <h2 className={`text-4xl text-center ${props.color} font-bold`}>
                {props.h2}
            </h2>
        </div>
    )
}

export default SemiHeading