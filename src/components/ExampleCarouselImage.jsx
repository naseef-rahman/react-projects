import React from "react";

function ExampleCarouselImage({ text }) {
  const style = {
    height: "400px",
    backgroundColor: "#777",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "2rem",
  };

  return <div style={style}>{text}</div>;
}

export default ExampleCarouselImage