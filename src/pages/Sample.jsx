import React from 'react'
import './sample.css'
import img1 from '../assets/ca.jpeg'
import img3 from '../assets/veg.avif'
import img2 from '../assets/as.jpeg'
import Navbar from './Navbar'
import button from './Button.jsx'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

export default function Sample(props) {
  const headingstyle={
    backgroundColor:"black",
    color:"red",
    
    
  }
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (

    <>
    <h1>hello {props.name}</h1>
    {/* <Navbar/>
      <h1 style={headingstyle}>react</h1>
      <p className='p1'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cupiditate libero rerum quibusdam inventore voluptatibus, necessitatibus hic, totam odit error blanditiis laboriosam et corrupti excepturi, maxime perspiciatis nostrum aspernatur quas harum.</p>
<div className='d0'>
    <div className='d1'>
    <img src={img1}  alt=""width={"200px"} />
    <br /><br />
      <button style={{borderRadius:'5px',backgroundColor:'yellow'}}>technology</button>
        <h2 style={{color:'blue',fontSize:'30px',textAlign:'center'}}>whats new in 2022 tech</h2>
      <p style={{color:'brown'}}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit asperiores at recusandae vero perferendis, officia aperiam, autem odio cupiditate voluptatum fuga voluptatibus quisquam, similique ratione necessitatibus laborum neque nulla nihil.</p>
    </div>
<div className='d2'>
    <img src={img3}  alt=""width={"200px"} />
    <br /><br />
      <button style={{borderRadius:'5px',backgroundColor:'yellow'}}>food</button>
        <h2 style={{color:'blue',fontSize:'30px',textAlign:'center'}}>delicious food</h2>
      <p style={{color:'brown'}}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit asperiores at recusandae vero perferendis, officia aperiam, autem odio cupiditate voluptatum fuga voluptatibus quisquam, similique ratione necessitatibus laborum neque nulla nihil.</p>
    </div>
    <div className='d3'>
    <img src={img2}  alt=""width={"200px"} height={"110px"} />
    <br /><br />
      <button style={{borderRadius:'5px', backgroundColor:'yellow'}}>automobile</button>
        <h2 style={{color:'blue',fontSize:'30px',textAlign:'center'}}>race to your heart</h2>
      <p style={{color:'brown'}}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit asperiores at recusandae vero perferendis, officia aperiam, autem odio cupiditate voluptatum fuga voluptatibus quisquam, similique ratione necessitatibus laborum neque nulla nihil.</p>
    </div>
</div>
{/* <img src={img1} alt="" width={"200px"}/> */}

{/* <Button variant="primary" onClick={handleShow}>
        Launch demo modal
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal> 
} */}
    </>


  )

}
