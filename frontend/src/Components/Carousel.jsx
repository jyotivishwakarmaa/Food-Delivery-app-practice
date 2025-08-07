import React from "react";
import Carousel from "react-bootstrap/Carousel";
import BGimg1 from "../images/bg1.jpg";
import BGimg2 from "../images/bg2.jpg";
import BGimg3 from "../images/bg3.jpg";
import BGimg4 from "../images/bg4.jpg";

const Carausel = () => {
  return (
    <Carousel fade interval={3000} pause={false}>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={BGimg1}
          style={{ width: "100%", height: "90vh" }}
          alt="First slide"
        />
       
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={BGimg2}
          style={{ width: "100%", height: "90vh" }}
          alt="Second slide"
        />
       
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={BGimg3}
          style={{ width: "100%", height: "90vh" }}
          alt="Third slide"
        />
       
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={BGimg4}
          style={{ width: "100%", height: "90vh" }}
          alt="Third slide"
        />
       
      </Carousel.Item>
    </Carousel>
  );
};

export default Carausel;
