import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'


const Parts = ({SpareRef}) => {

    
    const[data, setData] = useState([])
    const booknow = document.getElementById('booknow')
    
    const handleBook = (data_id)=>{
        booknow.style.display="block"
    }

    const handleCart = ()=>{

    }

    const spares = async()=>{
        try {
            const list = await axios.get("http://localhost:5000/api/auth/spares")
            setData(list.data.spares)
            console.log(list.data.spares);
            
            
            // alert(list.data.msg)
        } catch (error) {
            alert(error.response.data.msg)
        }
    }

    useEffect(()=>{
        
        spares()},[])
    // http://localhost:5000/api/auth/spares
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

    
    <div ref={SpareRef} className="sparemain flex flex-col gap-10 text-white p-20">
        

      <div className="spare text-center">
        <h2>Have a look on our available spares too!</h2>
      </div>

      <div className="sparediv grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((data)=>(
        <div  key={data._id} className="ser bg-amber-100 w-80 p-3 flex flex-col gap-5 text-black">
            
            <div className="part bg-amber-300">
                <img src={`http://localhost:5000${data.spareimage}`} alt={data.spareimage} style={{width:"300px",height:"250px"}} /></div>
            <div className="part serconpart">
                <span style={{fontWeight:'bold'}}>spare Title:</span> {data.sparetitle} <br/>
                <span style={{fontWeight:'bold'}}>spare Details:</span> {data.sparedescription} <br/>
                <span style={{fontWeight:'bold'}}>Price:</span> ${data.spareprice} 
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<br/><br/>
                <div className="btns flex flex-row justify-between">
                <button className='text-white bg-red-800 p-2 rounded' onClick={()=>handleBook(data._id)}>Book Now</button>
                <button className='text-white bg-amber-600 p-2 rounded' onClick={()=>handleCart(data._id)}>Add to Cart</button>
                </div>
                </div>
        </div>
        ))}

      </div>
    </div>
    </>
  )
}

export default Parts