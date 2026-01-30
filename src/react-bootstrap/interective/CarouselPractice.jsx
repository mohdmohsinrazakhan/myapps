import React, { useState } from "react";
import { Carousel, Button } from "react-bootstrap";

const CustomCarousel = () => {
  const [index, setIndex] = useState(2);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <div className="carousel-wrapper">
      <Carousel activeIndex={index} onSelect={handleSelect} indicators={true}>
        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" width={100} height={500}
            alt="First slide"
          />
          <Carousel.Caption>
            <h3>First Slide</h3>
            <p>This is the first slide.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-200 carousel-img"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" width={300} height={500}
            alt="Second slide"
          />
          <Carousel.Caption>
            <h3>Second Slide</h3>
            <p>This is the second slide.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 carousel-img"
            src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" width={100} height={500}
            alt="Third slide"
          />
          <Carousel.Caption>
            <h3>Third Slide</h3>
            <p>This is the third slide.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* Bottom Buttons */}
      <div className="carousel-buttons">
        <Button onClick={() => setIndex(index - 1)} disabled={index === 0}>
          ← Prev
        </Button>

        <Button
          onClick={() => setIndex(index + 1)}
          disabled={index === 2}
        >
          Next →
        </Button>
      </div>
    </div>
  );
};

export default CustomCarousel;
