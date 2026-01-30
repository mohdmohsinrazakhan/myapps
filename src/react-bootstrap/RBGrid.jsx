import React from 'react'
import { Container,Row,Col } from 'react-bootstrap'

const RBGrid = () => {
  return (
    <>
    <Container as="h1" className="bg-info" >
        <Row>
            <Col sm={8} class="Col-sm-8">
             1 of 1
            </Col>
            <Col sm={8} md="5" class="Col-sm-8">
             col-sm-8
            </Col>


            {/* <br />
            <hr />
            <Col as="p" className="bg-danger">
            This is danger Tag
            </Col> */}
        </Row>

        
    </Container>  
   
    <Container as="h1" className="bg-info" >
        <Row>
            <Col>
             1 of 2
            </Col>


            {/* <br />
            <hr />
            <Col as="p" className="bg-danger">
            This is danger Tag
            </Col> */}
        </Row>

        
    </Container>  
   </>
  )
}

export default RBGrid
