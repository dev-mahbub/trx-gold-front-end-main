"use client";

import Image from 'next/image';
import React, { useState, useEffect } from 'react';

const CountryList = () => {
  // State to store country data
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from the API
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all');
        const data = await response.json();
        // Set the countries data in state
        setCountries(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching countries:', error);
        setLoading(false);
      }
    };

    fetchCountries();
  }, []); // Empty dependency array means it runs once after the component mounts

  // Loading state
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Country List with Phone Codes and Flags</h1>
      <ul>
        {countries.map((country: any) => (
          <li key={country.cca3}>
            {country.name.common} - Phone Code: {country.idd?.root}{country.idd?.suffixes?.[0]}
            {/* Display the country's flag */}
            {/* <Image 
              src={country.flags?.png} // URL of the flag image
              alt={`Flag of ${country.name.common}`} // Alt text for accessibility
              width={50} // Set a width for the flag
              height={30} // Set a height for the flag
            /> */}
            {/* images: {
              domains: ['flagcdn.com'], // Add the external domain here
                }, */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CountryList;
