import React, { useRef } from 'react'
import Navbar from './Navbar'
import bike from "../Images/bike.png"
import { NavLink } from 'react-router-dom'
import Services from './Services'
import About from './About'
import Parts from './Parts'
import Footer from './Footer'

const Home = () => {
  const HomeRef = useRef(null)
  const AboutRef = useRef(null)
  const ServiceRef = useRef(null)
  const SpareRef = useRef(null)


 
  
  return (
    <>
    <Navbar HomeRef={HomeRef} AboutRef={AboutRef} ServiceRef={ServiceRef} SpareRef={SpareRef} />
    <Banner HomeRef={HomeRef}  ServiceRef={ServiceRef} SpareRef={SpareRef}/>
    <About AboutRef={AboutRef}/>
    <Services ServiceRef={ServiceRef}/>
    <Parts SpareRef={SpareRef}/>
    <Footer HomeRef={HomeRef} AboutRef={AboutRef} ServiceRef={ServiceRef} SpareRef={SpareRef}/>
    </>
  )
}

export default Home


export const Banner = ({HomeRef, ServiceRef, SpareRef})=>{
   const scrollToSection = (sectionRef) => {
    sectionRef.current.scrollIntoView({
      behavior: "smooth"
    });
  };
  return(
    <>
    <div ref={HomeRef} className="mt-10 banner flex flex-row justify-center items-center gap-30">
      <div className="bannerimg">
        <img src={bike} className='banner' alt="Bike" style={{width:"550px"}} />
      </div>
      <div className="bannercnt text-white flex flex-col gap-10">
        <h2 className='bannerh2'>
          Best Bike Repair & <br/>Maintainance Services
        </h2>

        <div className="buttondiv flex flex-row gap-10">
          <NavLink className="bannerbtn p-3 w-50 text-center rounded" onClick={()=>scrollToSection(ServiceRef)}>Bike Service</NavLink>
          <NavLink className="bannerbtn p-3 w-50 text-center rounded" onClick={()=>scrollToSection(SpareRef)}>Spare Parts</NavLink>
        </div>
        
        
      </div>
    </div>
    </>
  )
}
