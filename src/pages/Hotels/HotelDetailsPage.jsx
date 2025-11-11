import React, { useEffect, useState } from "react";
import { Container, Card, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { getHotelDetail } from "../../services/api";
import Sidebar from "../../components/Sidebar";

// import fallbackImage from "../../../public/images/Hotels/Dwarika.jpeg"

export default function HotelDetailsPage() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    getHotelDetail(id)
      .then((data) => setHotel(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner animation="border" className="mt-5" />;
  if (!hotel) return <p className="mt-5">Hotel not found</p>;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <h2>Hotel Details</h2>
        <Card className="stat-card overflow-hidden">
          <div style={{ height: 260, overflow: "hidden" }}>
            <img
              src={hotel?.image_url || fallbackImage}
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
              <strong>Bookings:</strong> {hotel.number_of_bookings} <br />
              <strong>Address:</strong> {hotel.address}
            </Card.Text>
          </Card.Body>
        </Card>
      </Container>
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.8293144287345!2d85.27227107517166!3d27.72255582482108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199cd054da51%3A0xe598bbef1513bf4e!2sH20!5e0!3m2!1sen!2snp!4v1762846669982!5m2!1sen!2snp" width="600" height="450" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
  );
}
