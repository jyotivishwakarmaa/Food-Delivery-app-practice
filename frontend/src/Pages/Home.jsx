import React from 'react'
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
// import BGimg from '../images/bg2.jpg'
import card1img from '../images/card1.jpg'
import card2img from '../images/card2.jpg'
import card3img from '../images/card3.jpg'
import Carousel from '../Components/Carousel';

const Home = () => {
  return (
    <>
      {/* <img src={BGimg} style={{ width: "100%", height: "100vh" }} /> */}
      <Carousel/>

      <div className="mainpg" style={{ backgroundColor: "lavender" }}>
        <h1 style={{ marginTop: "40px", textAlign: "center" }}>Food For You</h1>

        <div
          className="cards"
          style={{
            display: "flex",
            gap: "40px",
            justifyContent: "space-around",
          }}
        >
          <Card style={{ width: "25rem", marginTop: "30px" }}>
            <Card.Img src={card1img} />
            <Card.Body>
              <Card.Title>PASTA</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
              <div className="qty">
                <p>Rs. 100/-</p>
                <select name="qunty">
                  {Array.from(Array(6), (e, i) => {
                    return (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    );
                  })}
                </select>
              </div>
              <Button
                style={{
                  backgroundColor: "lavender",
                  border: "none",
                  color: "black",
                }}
                variant="primary"
                className="d-block mx-auto mt-3"
              >
                Add to cart
              </Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "25rem", marginTop: "30px" }}>
            <Card.Img src={card2img} />
            <Card.Body>
              <Card.Title>HAKKA-NOODLES</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>

              <div className="qty">
                <p>Rs. 100/-</p>
                <select name="qunty">
                  {Array.from(Array(6), (e, i) => {
                    return (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    );
                  })}
                </select>
              </div>
              <Button variant="primary" className="d-block mx-auto mt-3">
                Add to cart
              </Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "25rem", marginTop: "30px" }}>
            <Card.Img src={card3img} />
            <Card.Body>
              <Card.Title>CHOWMEIN</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>

              <div className="qty">
                <select name="qunty">
                  {Array.from(Array(6), (e, i) => {
                    return (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    );
                  })}
                </select>

                <select>
                  <option value="half">Half</option>
                  <option value="full">Full</option>
                </select>

                <p>Rs. 100/-</p>
              </div>
              <Button variant="primary" className="d-block mx-auto mt-3">
                Add to cart
              </Button>
            </Card.Body>
          </Card>
        </div>
      </div>
    </>
  );
}

export default Home