// Using client side rendering 
"use client"; 

// Importing the necessary modules 
import React, { Fragment} from 'react'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
// import Image from 'next/image'
import { Fade, Zoom, Slide, Flip  } from 'react-awesome-reveal';

// Creaing the home component 
const Home = () => {
  // Creating a function for showing the alert box on image click 
  const handleImageClick = () => {
    // Displaying the alert box 
    alert("Image Clicked!"); 
  }

  // Rendering the home component 
  return (
    <Fragment> 
      {/* Adding the component */}
      <Navbar /> 

      {/* Adding the image */}
      {/* <Image src={welcomeLogo} onClick={handleImageClick} alt='Welcome Logo' aria-label='Welcome logo'/>  */}

      {/* Adding the animation section */}
      <section>
        {/* Fade animation */}
        <div> 
          <Fade cascade duration={4000}> 
            <div className="ml-[40px] bg-blue-500 text-white p-30 h-50 m-auto w-[40%] ml-[30px]"> 
              <p> This content will fade in when scrolled into view </p>
            </div>
          </Fade>
        </div>

        {/* Slide animations */}
        <div className="mt-[70px]"> 
          <Slide direction='left' cascade triggerOnce className="mt-[10px]">
            <div className="bg-amber-950 text-white p-4 h-20 w-[40%] ml-[20px]"> Performance </div>
            <div className="bg-amber-600 text-white p-4 h-20 w-[40%] ml-[20px]"> Simplicity </div>
            <div className="bg-blue-600 text-white p-4 h-20 w-[40%] ml-[20px]"> Customization </div>
          </Slide>
        </div>

        {/* 
          // N/B: Choose animation direction for sliding... 
          <Slide direction="left" />  // Slide from left
          <Slide direction="right" /> // Slide from right
          <Slide direction="up" />    // Slide from bottom
          <Slide direction="down" />  // Slide from top
        */}

        {/* Flip animations */}
        <div className="mt-[60px]"> 
          <Flip cascade> 
            <div className="bg-cyan-950 p-4 h-30 w-[300px] ml-[30px] text-white text-[bolder]"> Flip Animation </div>
          </Flip>
        </div>


        {/* Zoom animations */}
        <div className="mt-[30px]"> 
          <Zoom cascade direction='left' delay={50}>
            <div className="bg-red-900 p-4 h-30 w-[300px] ml-[30px] text-white text-[bolder]"> Zoom Animation  </div>
          </Zoom>
        </div>
      </section>


      <h2 className=""> Hello User </h2>
      <p> Where are though ? </p>

      {/* Adding the footer  */}
      <Footer /> 
    </Fragment>
  )
}

// Exporting the home component 
export default Home