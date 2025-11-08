import React, { useEffect, useState } from 'react'

function Useeffects() {
    const [count,setCount]=useState(0);
    useEffect(()=>{
        document.title=`you clicked $ {count}times`;
    },[count]);

    useEffect(()=>{
      const timer=setInterval(()=>{
        console.log("timer running")
      },1000)
      
  return () => {
    clearInterval(timer);
    console.log("Timer stopped!");
  };
},[])

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Counter:{count}</h2>
      <button onClick={()=>setCount(count+1)}>increment</button>
    </div>
  )
}

export default Useeffects
