// Client side rendering 
"use client"; 

// Importing the necesssary modules 
import React, { Fragment} from 'react'
import { Fade, Zoom } from 'react-awesome-reveal'

// Creating the about component 
const About = () => {
  return (
    <Fragment> 
        <section className="p-10">
          <Fade direction='right' duration={2500}> 
            <div className="text-white bg-amber-600 h-[200px] w-[200px] ml-[50px] p-10 h-[fit-content]">
              <p> 
                About Page
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Commodi exercitationem   
              </p>
            </div>
          </Fade> 
        </section>
        <section className="p-10">
          <Zoom duration={3000}> 
            <div className="text-white bg-blue-300 h-[200px] w-[200px] ml-[50px] p-10 h-[fit-content]">
              <p> 
                About Page
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Commodi exercitationem quae  
              </p>
            </div>
          </Zoom> 
        </section>
    </Fragment>
   
  )
}

// Exporting the about component 
export default About