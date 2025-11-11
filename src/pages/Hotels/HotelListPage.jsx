import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner, Button } from "react-bootstrap";
import { getHotels } from "../../services/api";
import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import fallbackImage from "../../../public/images/Hotels/Dwarika.jpeg"

export default function HotelListPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const role = (localStorage.getItem("role") || "").toLowerCase();

  // const fallbackImage = "/images/Hotels/default.jpg"; // put a default image in public/images/Hotels

  useEffect(() => {
    getHotels()
      .then((data) => setHotels(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner animation="border" className="mt-5" />;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <h2>All Hotels</h2>
        {role === "admin" && (
          <Button as={Link} to="/hotels/add" variant="primary" className="mb-3">
            Add Hotel
          </Button>
        )}
        <Row className="g-3">
          {hotels.length === 0 && <p>No hotels available.</p>}
          {hotels.map((hotel) => (
            <Col md={4} key={hotel.id}>
              <Card className="stat-card overflow-hidden">
                <div style={{ height: 160, overflow: "hidden" }}>
                  <img
                    src={hotel.image_url }
                    alt={hotel.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => { e.currentTarget.src = fallbackImage; }}
                  />
                </div>
                <Card.Body>
                  <Card.Title>{hotel.name}</Card.Title>
                  <Card.Text>
                    <strong>City:</strong> {hotel.city} <br />
                    <strong>Rating:</strong> {hotel.rating} / 10 <br />
                    <strong>Bookings:</strong> {hotel.number_of_bookings}
                  </Card.Text>
                  <Button as={Link} to={`/hotels/${hotel.id}`} variant="secondary">
                    View Details
                  </Button>
                </Card.Body>
                
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
