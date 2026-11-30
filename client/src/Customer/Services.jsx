import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'

const Services = ({ServiceRef}) => {
    

    const[data, setData] = useState([])
    const booknow = document.getElementById('booknow')
    
    const handleBook = (data_id)=>{
        booknow.style.display="block"
    }

    const[count, setCount] = useState(1)
    const handleCart = (dataid)=>{
        let cartcount = document.getElementById('cartcount')
        setCount((p)=>p+1)
        cartcount.textContent=count

    }

    const services = async()=>{
        try {
            const list = await axios.get("http://localhost:5000/api/auth/services")
            setData(list.data.services)
            console.log(list.data.services);
            
            
            // alert(list.data.msg)
        } catch (error) {
            alert(error.response.data.msg)
        }
    }

    useEffect(()=>{
        
        services()},[])
    // http://localhost:5000/api/auth/service
  return (
    <>
    {/* <div id='booknow' className="booknow flex flex-wrap justify-center items-center flex-row text-white">
        <form className='flex flex-col gap-10'>
            <input type="text" className='bg-amber-50 p-3 rounded'/>
            <input type="text" className='bg-amber-50 p-3 rounded'/>
            <input type="text" className='bg-amber-50 p-3 rounded'/>
            <input type="text" className='bg-amber-50 p-3 rounded'/>
            <input type="text" className='bg-amber-50 p-3 rounded'/>
            <input type="text" className='bg-amber-50 p-3 rounded'/>
            <input type="submit" className='bg-green-500 p-3 rounded'/>                                                     
        </form>
    </div> */}


    <div ref={ServiceRef} className="servicemain flex flex-col gap-10 text-white p-20">
        

      <div className="service text-center">
        <h2 className='text-amber-300 font-bold'><i>Looking for a Service?</i></h2>
        
      </div>

      <div className="servicediv grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((data)=>(
        <div  key={data._id} className="ser bg-amber-100 w-80 p-3 flex flex-col gap-5 text-black">
            
            <div className="part bg-amber-300">
                <img src={`http://localhost:5000${data.serviceimage}`} alt={data.serviceimage} style={{width:"300px",height:"250px"}} /></div>
            <div className="part serconpart">
                <span style={{fontWeight:'bold'}}>Service Title:</span> {data.servicetitle} <br/>
                <span style={{fontWeight:'bold'}}>Service Details:</span> {data.servicedescription} <br/>
                <span style={{fontWeight:'bold'}}>Price:</span> ${data.serviceprice} 
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<br/><br/>
                <div className="btns flex flex-row justify-between">
                <button className='text-white bg-red-800 p-2 rounded' onClick={()=>handleBook(data._id)}>Book Now</button>
                <button className='text-white bg-amber-600 p-2 rounded cursor-pointer' onClick={()=>handleCart(data._id)}>Add to Cart</button>
                </div>
                </div>
        </div>
        ))}

      </div>
    </div>
    </>
  )
}

export default Services