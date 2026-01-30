import { Carousel } from 'react-bootstrap'
import React from 'react'

// import {  } from 'react-bootstrap'
const MyImage = ({ text }) => {

  Image=[
    {id:1, 
      MyImage:src="https//wowslider.com/sliders/demo-44/data1/images/bridge.jpg"
     }
  ]

  return (
    <img
      className="d-block w-100"
      src={`https://wowslider.com/sliders/demo-44/data1/images/bridge.jpg=${text}`}
      alt={text}
    />
  )
}

const RBCarousels = () => {
  return (
     <Carousel>
      <Carousel.Item>
        <MyImage text="First slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <MyImage text="Second slide" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <MyImage text="Third slide" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  )
}

export default RBCarousels
