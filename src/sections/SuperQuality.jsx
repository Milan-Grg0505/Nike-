import React from 'react';
import Button from '../components/Button'; // Importing a custom Button component.
import { shoe8 } from '../assets/images'; // Importing an image asset for the shoe.

const SuperQuality = () => {
  return (
    // Section element representing the "about-us" section of the page.
    <section
      id='about-us'
      className='flex justify-between items-center max-lg:flex-col gap-10 max-container'
    >
      {/* Left-side content: heading, description, and button */}
      <div className='flex flex-1 flex-col'>
        {/* Heading with styled text. "Super Quality" is highlighted in a different color */}
        <h2 className='font-palanquin text-4xl font-bold lg:max-w-lg'>
          We Provide You <span className='text-coral-red'>Super</span>  <span className='text-coral-red'>Quality</span> Shoes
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
        <div className='mt-11'>
          <Button label="View details" />
        </div>
      </div>

      {/* Right-side content: image of the shoe */}
      <div className='flex flex01 justify-center items-center'>
        {/* Shoe image, styled to be responsive and object-fit set to 'contain' */}
        <img 
          src={shoe8} 
          alt="shoe8"
          width={570}
          height={522} 
          className='object-contain'
        />
      </div>
    </section>
  );
}

export default SuperQuality;
