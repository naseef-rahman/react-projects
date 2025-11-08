import React, { useState } from 'react'

function Bulb() {
    
  const [light, setLight] = useState(false);
  function toggleLight() {
    setLight(!light);
  }
  return (
    
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Light On / Off</h2>
      <div
        style={{
          margin: "20px auto",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          backgroundColor: light ? "yellow" : "gray",
          boxShadow: light ? "0 0 20px yellow" : "none",
        }}
      ></div>
    <p style={{ fontSize: "18px" }}>
        {light ? "💡 Light is ON" : "⚫ Light is OFF"}
      </p>
       <button
        onClick={toggleLight}
        style={{
          backgroundColor: "black",
          color: "white",
          padding: "10px 20px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Toggle Light
      </button>
      
    </div>
  )
}

export default Bulb
