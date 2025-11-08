import React from 'react'
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';

function Machine({travel}) {
  return (
    <div style={{backgroundImage:`url("https://clooper.com/blog/wp-content/uploads/2024/03/types-of-tourism.jpg")`, backgroundSize:"cover",backgroundRepeat:"no-repeat",height:"800px"}}>
    <h1 style={{textAlign:"center", color:"green", fontSize:"bold"}}>Explore the World 🌍</h1> 
    
    
    <div>
     
    </div>
    <Row xs={1} md={4} className="g-4">
      {travel.map((index, idx) => (
        <Col key={idx}>
          <Card>
            <Card.Img variant="top" src={index.image}style={{height:"200px"}} />
            <Card.Body>
              <Card.Title>{index.place}</Card.Title>
              <Card.Text>
               {index.description}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
    </div>
  )
}

export default Machine
