import React, { useState } from 'react'

function Events() {
    const[text,settext]=useState("");

    const handlechange=(e)=>{
        console.log(e.target.value);
        settext(e.target.value);
    };
  return (
    <div>
     <input type="text" placeholder='type something' onChange={handlechange} /> 
     <p>you typed:{text}</p>
    </div>
  )
}

export default Events
