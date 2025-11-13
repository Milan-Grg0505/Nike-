import React from 'react';
import { products } from '../constants'; // Importing an array of products from a constants file
import PopularProductCard from '../components/PopularProductCard'; // Importing a reusable card component for displaying each product

const PopularProducts = () => {
  return (
    // Main section for displaying popular products
    <section 
      id="products"
      className='max-container max-sm:mt-12' // Responsive container with margin-top for smaller screens
    >
      {/* Heading and description for the popular products section */}
      <div className='flex flex-col justify-start gap-5'>
        <h2 className='text-4xl font-palanquin font-bold'>
          Our <span className='text-coral-red'>Popular</span> Products
        </h2>
        
        {/* Short description about the products */}
        <p className='lg:max-w-lg mt-2 font-montserrat text-slate-gray'>
          Experience top-notch quality and style with our sought-after selections. Discover a world of comfort, design, and value.
        </p>
      </div>

      {/* Product grid layout for displaying product cards */}
      <div className='mt-16 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-4 gap-14'>
        {products.map((product) => (
          // Render a PopularProductCard for each product, passing all product properties via the spread operator
          <PopularProductCard 
            key={product.name} // Unique key for each product based on its name
            {...product} // Spread operator to pass all product properties as props to the PopularProductCard component
          />
        ))}
      </div>
    </section>
  );
}

export default PopularProducts;
