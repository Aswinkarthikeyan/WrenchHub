import React, { useRef } from 'react'
import engine from "../Images/engine.png"

const About = ({AboutRef}) => {
  
  return (
    <>
    <div ref={AboutRef} className="aboutmain text-white flex flex-row justify-center items-center gap-40 mt-20">
        <div className="abouttext" style={{fontSize:"50px", fontWeight:'bold'}}>TIMELESS<br/>MANICHINES<br/><span className='text-red-700'>REBORN</span>
        <p style={{fontSize:"15px", fontWeight:'normal'}}>We don't fix Motorcycles; <br/>we preserve history with modern precision.</p>
        </div>
        <div className="aboutimg">
            <img src={engine} alt="WrenchHub" style={{width:"300px", opacity:0.7}} />
        </div>
    </div>
    </>
  )
}

export default About