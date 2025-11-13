import React from 'react';

const ShoeCard = ({ imgURL, changeBigShoeImage, bigShoeImg }) => {

  // Handle click event to change the displayed large shoe image
  const handleClick = () => {
    // Only update the big shoe image if the current one is not already selected
    if (bigShoeImg !== imgURL.bigShoe) {
      changeBigShoeImage(imgURL.bigShoe); // Update the main shoe image
    }
  }

  return (
    <div 
      className={`border-2 rounded-xl  
        ${bigShoeImg === imgURL.bigShoe ? 'border-coral-red' : 'border-transparent'} 
        cursor-pointer max-sm:flex-1
      `} 
      onClick={handleClick}
    >
      {/* Shoe image container with background styles */}
      <div className='flex justify-center items-center bg-card bg-center bg-cover sm:h-40 rounded-xl max-sm:p-4'>
        <img 
          src={imgURL.thumbnail}  // Display the shoe's thumbnail image
          alt="shoe collection" 
          width={127} 
          height={103} 
          className='object-contain'  // Ensure the image fits inside the container without distortion
        />
      </div>
    </div>
  )
}

export default ShoeCard;
