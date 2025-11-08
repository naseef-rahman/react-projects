import React, { useEffect, useState } from "react";

function Clocks() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Cleanup function
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🕒 Current Time</h2>
      <h1>{time}</h1>
    </div>
  );
}

export default Clocks;
