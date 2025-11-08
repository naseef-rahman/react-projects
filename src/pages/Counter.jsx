import React, { useState } from 'react'

function Counter({isLoggedIn}) {
    const [count,setCount]=useState(0)
    const[color, setcolor]=useState("white")
    function increase(){
        setCount(count+1)
    }
    // function decrease(){
    //     setCount(count-1)
    // }
    function reset(){
        setCount(0)
    }
   
      
  return (
    
    <div >
      
      <div>
        {isLoggedIn?<h2>welcome back!</h2>:<h2>please login</h2>}
      </div>
      <button onClick={()=>alert("eda duplicate indian")}>click here</button>
      <h1 style={{textAlign:'center', fontSize:'18px', color:'red' }}>counter app</h1>
      <p style={{textAlign:'center'}}>count:{count}</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
      <button onClick={increase} style={{justifyContent:'center', backgroundColor:'yellow', color:'white',width:'80px', height:'30px',borderRadius:'5px'}}>increment</button>
      <button onClick={()=>setCount(count-1)} style={{justifyContent:'center', backgroundColor:'red', color:'white',width:'80px', height:'30px',borderRadius:'5px'}}>decrement</button>
      <button onClick={reset}style={{justifyContent:'center', backgroundColor:'green', color:'white',width:'80px', height:'30px',borderRadius:'5px'}}>reset</button>
    </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' ,backgroundColor:color,}}>
        <button onClick={()=>setcolor("blue")} >click here</button>
        <button onClick={()=>setcolor("green")} >click here</button>
        <button onClick={()=>setcolor("purple")}>click here</button>
      
    </div>
    </div>
  )
}

export default Counter
