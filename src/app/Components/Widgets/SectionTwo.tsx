import React from 'react'
import SemiHeading from '../Shared/SemiHeading'
import BoxOne from '../Shared/BoxOne'
import ImageOne from '../../../../public/sec-2-one.png'
import ImageTwo from '../../../../public/sec-2-two.png'
import ImageThree from '../../../../public/sec-2-three.png'

const SectionTwo = () => {
    return (
        <section className='py-20'>
            <SemiHeading color='text-gray-800' h2="All Your Rental Bookings in One Place" />
            <p className='text-gray-600 text-center mt-4'>
                Organize, Manage & Digitize Every Booking with Caryaati Car Rental Booking Software in just under 60 Seconds
                <br />
                Effortlessly attract and secure renters with our all-in-one car rental booking software. Streamline discovery, engagement, and rental agreements all from one powerful dashboard.
            </p>
            <div className='flex justify-center items-center gap-8 mt-12'>
                <BoxOne img={ImageOne} heading="Unleash the Power of ERP-III in Under 20 Min!" text="" />
                <BoxOne img={ImageTwo} heading="Tailoring to Your Company's Vision" text="" />
                <BoxOne img={ImageThree} heading="Convert your Leads, Transform into Customers" text="" />
            </div>
        </section>
    )
}

export default SectionTwo