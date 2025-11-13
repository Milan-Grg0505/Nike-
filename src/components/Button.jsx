import React from 'react';

const Button = ({ label, iconURL, backgroundColor, textColor, borderColor,fullWidth }) => {
  return (
    // Button element with styling for layout, padding, border, background, and text
    <button className={`flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none 
      ${backgroundColor 
        ? `${backgroundColor} ${textColor} ${borderColor}`
        : "bg-coral-red text-white border-coral-red"} 
      rounded-full ${fullWidth && 'w-full'}`}>
      
      {/* Render the button's label (text) */}
      {label}

      {/* Conditionally render an icon image if the iconURL is provided */}
      {iconURL && (
        <img 
          src={iconURL} // Image source passed as the iconURL prop
          alt="arrow right icon" // Alt text for the image
          className='ml-2 rounded-full w-5 h-5' // Styling for spacing, size, and rounded corners
        />
      )}
    </button>
  );
}

export default Button;
