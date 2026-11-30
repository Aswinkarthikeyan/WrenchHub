import insta from '../Images/insta.png'
import fb from '../Images/fb.png'
import x from '../Images/x.png'
import { Link } from 'react-router-dom'

const Footer = ({HomeRef, AboutRef, ServiceRef,SpareRef}) => {
   const scrollToSection = (sectionRef) => {
    sectionRef.current.scrollIntoView({
      behavior: "smooth"
    });
  };
  return (
    <>
    <div className="footer border p-10 border-gray-900 text-white flex flex-row justify-evenly items-center">
        <div className="foot flex flex-col gap-10">
        WrenchHub<br/>
        Automobile Services & Sales<br/><br/>
        12, Vinayagar Kovil Street,<br/>
        Dubai Main Road, Dubai Bus Stand,<br/>
        Dubai - 6522<br/><br/>
        +22 123456789<br/>
        contact@wrenchhub.com
        </div> 

        <div className="foot flex flex-col gap-3">
            <h2>Quick Links:</h2>
        <Link onClick={()=>scrollToSection(HomeRef)}>Home</Link>
        <Link onClick={()=>scrollToSection(ServiceRef)}>Services</Link>
        <Link onClick={()=>scrollToSection(SpareRef)}>Parts</Link>
        <Link>Testimonials</Link>
        <Link onClick={()=>scrollToSection(AboutRef)}>About us</Link>
        </div>

        <div className="foot flex flex-col gap-10">
            <p>Follow us on Social Media</p>
            <div className="media flex flex-row gap-5">
            <img src={insta} alt="insta" style={{width:'50px'}} />
            <img src={fb} alt="fb"  style={{width:'50px'}}/>
            <img src={x} alt="x"  style={{width:'50px'}}/>
            </div>

        </div>
    </div>
    </>
  )
}

export default Footer