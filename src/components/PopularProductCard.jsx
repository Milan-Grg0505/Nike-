import React from 'react';
import { star } from '../assets/icons'; // Importing a star icon for the product rating

const PopularProductCard = ({ imgURL, name, price }) => {
  return (
    // Card container with flexbox layout and responsive width for smaller screens
    <div className='flex flex-1 flex-col w-full max-sm:w-full'>
      
      {/* Product image */}
      <img 
        src={imgURL}  // Source of the product image, passed via props
        alt={name}  // Alt text set to the product name for accessibility
        className='w-[280px] h-[280px]'  // Image dimensions
      />

      {/* Rating section with star icon and rating value */}
      <div className='mt-8 flex justify-start gap-2.5'>
        <img 
          src={star}  // Star icon representing the rating
          alt="rating" 
          width={24} 
          height={24} 
        />
        <p className='font-montserrat text-xl leading-normal text-slate-gray'>
          (4.5) {/* Static rating value (can be dynamic if needed) */}
        </p>
      </div>

      {/* Product name displayed as a heading */}
      <h3 className='mt-2 text-2xl leading-normal font-semibold font-palanquin'>
        {name} {/* Product name passed as a prop */}
      </h3>

      {/* Product price styled in a specific color and font */}
      <p className='mt-2 font-semibold font-montserrat text-coral-red text-2xl leading-normal'>
        {price} {/* Product price passed as a prop */}
      </p>
    </div>
  );
}

export default PopularProductCard;
