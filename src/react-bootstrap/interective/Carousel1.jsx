import Carousel from 'react-bootstrap/Carousel';

function Carousel1() {
  return (
    <Carousel>
      <Carousel.Item interval={1000}>
        <img  
        className="d-block w-100" 
        src="https://wowslider.com/sliders/demo-18/data1/images/hongkong1081704.jpg"
        text="Second slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={500}>
        <img  
        className="d-block w-100" 
        src="https://wowslider.com/sliders/demo-18/data1/images/shanghai.jpg"
        text="Second slide" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
       <img 
       className="d-block w-100" 
       src="https://wowslider.com/sliders/demo-44/data1/images/bridge.jpg"
       
       text="Third slide" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Carousel1;