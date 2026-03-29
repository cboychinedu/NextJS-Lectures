// Using client 
"use client"; 

// Importing the necessary modules 
import React, { useState, useEffect, Fragment } from 'react'; 
import { MoonLoader } from 'react-spinners';

// Creating the blog component
const Blog = () => {
  // Creating the state for loading 
  const [isLoading, setIsLoading] = useState(true); 

  // Use effect
  useEffect(() => {
    // Set a timer for 3 seconds 
    const timer = setTimeout(() => {
      // Set the loading to be false 
      setIsLoading(false); 
    }, 3000); 

    // Cleanup the timer if the componenst unmounts 
    return () => clearTimeout(timer); 

  }, []); 

  // Show the loading screen if the isLoading is true 
  if (isLoading) {
    // Show the loader 
    return(
      <Fragment> 
        <div className="flex h-screen w-full items-center justify-center bg-white"> 
          <MoonLoader /> 
        </div>
      </Fragment>
    )
  }

  // rendering the blog page 
  return (
    <Fragment> 
        <div className="p-10"> 
          <h1 className="text-3xl font-bold"> Blog Page </h1>
          <p className="mt-4 text-gray-600"> 
            This content was hidden behind a loader for 3 seconds! 
          </p>
        </div>
    </Fragment>
  )
}

// Exporting the blog page 
export default Blog