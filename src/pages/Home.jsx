import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import "../styles/Home.css";

export default function Home() {
  const [formData, setFormData] = useState({
    checkin: "",
    checkout: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching hotels from ${formData.checkin} to ${formData.checkout}`);
  };

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="overlay">
          <Container className="text-center text-white">
            <h1>Explore Beautiful Hotels in Nepal</h1>
            <p>Find your stay — from luxury resorts to cozy homestays.</p>

            <Form className="search-form" onSubmit={handleSearch}>
              <Row className="justify-content-center">
                <Col md={3}>
                  <Form.Control
                    type="date"
                    name="checkin"
                    value={formData.checkin}
                    onChange={handleChange}
                    required
                  />
                </Col>
                <Col md={3}>
                  <Form.Control
                    type="date"
                    name="checkout"
                    value={formData.checkout}
                    onChange={handleChange}
                    required
                  />
                </Col>
                <Col md={2}>
                  <Button type="submit" variant="warning" className="w-100">
                    Search
                  </Button>
                </Col>
              </Row>
            </Form>
          </Container>
        </div>
      </section>

      <section className="hotels-section py-5">
        <Container>
          <h2 className="text-center mb-4">Popular Hotels</h2>
          <Row>
            <Col md={4}>
              <Card className="hotel-card">
                <Card.Img variant="top" src="/public/images/Hotels/Mystic_mountain.jpeg" />
                <Card.Body>
                  <Card.Title>Mystic Mountain Resort</Card.Title>
                  <Card.Text>Nagarkot, Bhaktapur</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="hotel-card">
                <Card.Img variant="top" src="/public/images/Hotels/temple-tree-resort-spa.jpg" />
                <Card.Body>
                  <Card.Title>Temple Tree Resort</Card.Title>
                  <Card.Text>Pokhara, Kaski</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="hotel-card">
                <Card.Img variant="top" src="/public/images/Hotels/megauli_serai.jpeg" />
                <Card.Body>
                  <Card.Title>Meghauli Serai</Card.Title>
                  <Card.Text>Chitwan National Park</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="hotel-card">
                <Card.Img variant="top" src="/public/images/Hotels/megauli_serai.jpeg" />
                <Card.Body>
                  <Card.Title>Meghauli Serai</Card.Title>
                  <Card.Text>Chitwan National Park</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="hotel-card">
                <Card.Img variant="top" src="/public/images/Hotels/megauli_serai.jpeg" />
                <Card.Body>
                  <Card.Title>Meghauli Serai</Card.Title>
                  <Card.Text>Chitwan National Park</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="hotel-card">
                <Card.Img variant="top" src="/public/images/Hotels/megauli_serai.jpeg" />
                <Card.Body>
                  <Card.Title>Meghauli Serai</Card.Title>
                  <Card.Text>Chitwan National Park</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}
