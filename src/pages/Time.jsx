import React, { useEffect, useState } from 'react'
import { Prev } from 'react-bootstrap/esm/PageItem';

function Time() {
    const[count,setCount]=useState(0);
useEffect(() => {                                 
    // Set up an interval that runs every second
    const timer = setInterval(() => {              
      setCount((prevCount) => prevCount + 1);     
    }, 1000);                                  

    
    return () => clearInterval(timer);              
  }, []);   
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Auto Counter</h2>
      <h1>{count}</h1>
    
    </div>
  )
}

export default Time
