import React from 'react'
import SemiHeading from '../Shared/SemiHeading'

const SectionOne = () => {
    return (
        <section className='bg-linear-to-tl from-(--yellow) to-black py-20'>

            <SemiHeading color='text-white' h2="Your Car Rental Platform with the Leading Car Rental System" />
            <SemiHeading color='text-white' h2=" & Rent a Car App Dubai" />

            <div className='mx-20 h-96 mt-10'>
                <video src="https://caryaati.ai/assets/images/video2.mp4" controls className='w-full h-full object-cover rounded-2xl'></video>
            </div>
        </section>
    )
}

export default SectionOne