import React from 'react'
import Card from 'react-bootstrap/Card';


function Boot(props) {
  return (
    <div>
      <Card style={{ width: '18rem' ,backgroundColor:"green",textAlign:"center"}}>
      <Card.Body>
        <Card.Title>{props.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{props.age}</Card.Subtitle>
        <Card.Text>
          {props.course}
        </Card.Text>
        <Card.Link href="#"></Card.Link>
        <Card.Link href="#"></Card.Link>
      </Card.Body>
    </Card> 
    </div>
  )
}

export default Boot
