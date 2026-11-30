import { NavLink, useNavigate } from 'react-router-dom'
import carticon from '../Images/cart.png'
import profile from '../Images/profile.png'
import hearts from '../Images/hearts.png'
import { useRef, useState } from 'react'
import axios from 'axios'


const Navbar = ({HomeRef, AboutRef, ServiceRef, SpareRef}) => {

  const navigate = useNavigate()

  const handleLogout = ()=>{
    const getToken = localStorage.removeItem("token")
    if(!getToken){
      navigate('/login')
      return alert("User Logged out Successfully!")
    }
  }
  const profiled = useRef(null)
  const closeProfile = useRef(null)
  const[close, setClose] = useState(false)
  const[editProf, setEditProf] = useState(false)
  const [cart, setCart] = useState(false)

  const [myData, setMyData] = useState({username:"",useremail:"",userpassword:""})
  const getUserData = async ()=>{
    const users = await axios.get("")
  }

  const handleProfile = ()=>{
    setClose(!close)
  }

  const editProfile = ()=>{
    setClose(!close)
  }

  const handleCart = ()=>{
    setCart(!cart)
  }
  
  const scrollToSection = (sectionRef) => {
    sectionRef.current.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <>
    
   <div className="mainnav sticky top-0 p-2 bg-black text-white flex flex-wrap flex-row justify-evenly items-center">
        <div className="logo ms-40 text-2xl" style={{fontWeight:'bold'}}><NavLink  onClick={()=>scrollToSection(HomeRef)}>WrenchHub Garage</NavLink></div>
        <div className="navsec flex gap-5">
            <NavLink onClick={()=>scrollToSection(HomeRef)}>Home</NavLink>
            <NavLink onClick={()=>scrollToSection(ServiceRef)}>Services</NavLink>
            <NavLink onClick={()=>scrollToSection(SpareRef)}>Spares</NavLink>
             <NavLink /* onClick={()=>scrollToSection(TestimonialRef)}  */>Testimonials</NavLink>
            <NavLink onClick={()=>scrollToSection(AboutRef)}>About us</NavLink>
        </div>
        <div className="icons flex gap-5">
          {/* CART */}
            <NavLink className="text-yellow-800 flex items-center rounded-3xl w-10 text-center"><img className='navicons' src={carticon} style={{width:"30px",}} alt="C" onClick={handleCart}/></NavLink>
            <p style={{position:'relative', right:'25px'}} id='cartcount'></p>


          {/* CART POP-UP */}
          {cart&&<div className="cartBoxmain bg-amber-200 flex flex-wrap flex-row p-5 justify-center rounded w-150 h-120" style={{position:'absolute', top:'70px', right:'10px'}}>
            <div className="cartBox bg-amber-100 flex flex-col w-150 gap-5 p-5">ITEMS</div>

          </div>
          }

          {/* PROFILE ICON */}
            <NavLink className="text-yellow-800 flex items-center rounded-3xl w-10 text-center"><img className='navicons' src={profile} style={{width:"30px",}} alt="P" onClick={handleProfile} /></NavLink>

            {/* ORDERS */}
            <NavLink className="text-yellow-800 flex items-center rounded-3xl text-center"><img className='navicons' src={hearts} style={{width:"45px",}} alt="O" /></NavLink>
        </div>

        {/* PROFILE POP-UP */}
        {close&&<div ref={profiled} className="profileflex flex-col gap-5 bg-amber-50 text-black p-2 rounded" style={{position:'absolute', top:'50px', right:'125px',display:'block'}}>

          <h1>Name</h1>
          <h1>E-mail</h1>
          <h1>Phone</h1>
          <button className='profEdit bg-blue-500 text-white  p-2 rounded text-center' onClick={()=>{editProfile; setEditProf(!editProf);setClose(!close)}}>EDIT</button>
          <button className='logoutbtn bg-red-500 p-2 rounded text-white  text-center ms-5' onClick={handleLogout}>LOGOUT</button>
        </div>
        }

        {/* EDIT PROFILE POP-UP */}
        { editProf&&<div style={{position:'absolute', top:'50px'}} className="editProfile flex flex-wrap flex-row justify-center items-center  bg-black">
          <div className="profileInputs  bg-gray-900 w-335 flex flex-row justify-center items-center h-165 text-black">
            <form className='w-100 h-100 flex flex-col gap-8 p-10 rounded opacity-100'>
          <input type="text" name="" placeholder='Username' className='bg-amber-100 p-2 rounded'  />
          <input type="text" name="" placeholder='UserEmail'  className='bg-amber-100 p-2 rounded'/>
          <input type="text" name="" placeholder='UserPhone'  className='bg-amber-100 p-2 rounded'/>
          <input type="text" name="" placeholder='UserPassword'  className='bg-amber-100 p-2 rounded'/>
          <div className="buttondiv flex flex-row justify-between">
          <input type='submit' value="UPDATE" className='profEdit cursor-pointer bg-blue-500 text-white text-center w-30 p-2' />
          <input type='submit' value="CANCEL" className='logoutbtn cursor-pointer bg-red-500 text-white text-center w-30 p-2' onClick={()=>setEditProf(!editProf)}/>
          
          </div>
          </form>
          </div>
        </div> }
    </div>
    </>
  )
}

export default Navbar