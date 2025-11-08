import React, { useState } from 'react';

function Profile({ onclickfunction, initialValue, incrementStep }) {
  // state to hold the count value
  const [count, setCount] = useState(initialValue);

  // increase count by incrementStep
  const increase = () => {
    setCount(count + incrementStep);
  };

  // decrease count by incrementStep
  const decrease = () => {
    setCount(count - incrementStep);
  };

  // reset count to initial value
  const reset = () => {
    setCount(initialValue);
  };

  return (
    <>
      {/* Parent button */}
      <div>
        <button onClick={onclickfunction} className="btn btn-primary mt-3">
          click me
        </button>
      </div>

      {/* Counter buttons */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "20px" }}>
        <button
          onClick={increase}
          style={{ backgroundColor: "green", color: "white", borderRadius: "5px", padding: "8px 12px" }}
        >
          addition
        </button>

        <button
          onClick={decrease}
          style={{ backgroundColor: "orange", color: "white", borderRadius: "5px", padding: "8px 12px" }}
        >
          subtract
        </button>

        <button
          onClick={reset}
          style={{ backgroundColor: "blue", color: "white", borderRadius: "5px", padding: "8px 12px" }}
        >
          reset
        </button>
      </div>

      {/* Display count */}
      <h3 style={{ textAlign: "center", marginTop: "15px" }}>Count: {count}</h3>
    </>
  );
}

export default Profile;
