import React from 'react'
import { offer } from '../assets/images';
import Button from '../components/Button';
import { arrowRight } from '../assets/icons';

const SpecialOffer = () => {
  return (
    <section className='flex justify-wrap items-center max-xl:flex-col-reverse gap-10 max-container'>
      <div className='flex-1'>
        <img src={offer} alt=""
          width={773}
          height={687}
          className='object-contain w-full'
        />
      </div>

      <div className='flex flex-1 flex-col'>
        {/* Heading with styled text. "Super Quality" is highlighted in a different color */}
        <h2 className='font-palanquin text-4xl font-bold lg:max-w-lg'>
          <span className='text-coral-red'>Special</span> Offer
        </h2>

        {/* First paragraph describing the product's quality and craftsmanship */}
        <p className='mt-4 lg:max-w-lg info-text'>
          Ensuring premium comfort and style, our meticulously crafted footwear is designed to elevate your experience, providing you with unmatched quality, innovation, and a touch of elegance.
        </p>

        {/* Second paragraph emphasizing the dedication to quality and customer satisfaction */}
        <p className='mt-6 lg:max-w-lg info-text'>
          Our dedication to detail and excellence ensures your satisfaction.
        </p>

        {/* Button to view more details, rendered using the custom Button component */}
        <div className='mt-11 flex flex-wrap gap-4' >
          <Button label="View details" 
            iconURL={arrowRight}
          />

          <Button
            label="Learn More"
            backgroundColor = "bg-white"
            borderColor ="border-slate-gray"
            textColor="text-slate-gray"
          />
        </div>
      </div>
    </section>
  )
}

export default SpecialOffer;