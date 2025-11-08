import React from 'react'

function Products({info}) {
  return (
    <>
    <div className="card shadow-sm p-3 text-center" style={{ width: "300px", margin: "auto" }}>
      <h4>{info.name}</h4>
      <p>Email: {info.email}</p>
      <p>Location: {info.location}</p>
    </div>
    
    </>
  )
}

export default Products
