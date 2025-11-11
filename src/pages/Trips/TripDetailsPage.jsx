import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Spinner } from "react-bootstrap";
import { getTripDetail } from "../../services/api";
import Sidebar from "../../components/Sidebar";
import ReviewForm from "../Reviews/ReviewForm";
import ReviewList from "../Reviews/ReviewList";

export default function TripDetailsPage() {
  const { id } = useParams(); 
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTripDetail(id)
      .then((data) => setTrip(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner animation="border" className="mt-5" />;
  if (!trip) return <p className="mt-5">Trip not found</p>;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header">
          <h2>Trip Details</h2>
          <p>All the information about this trip.</p>
        </div>
        <Card className="stat-card">
          <Card.Body>
            <Card.Title>{trip.title || trip.destination}</Card.Title>
            <Card.Text>
              <strong>Destination:</strong> {trip.destination} <br />
              <strong>Start Date:</strong> {trip.start_date} <br />
              <strong>End Date:</strong> {trip.end_date} <br />
              <strong>Number of People:</strong> {trip.number_of_people || "N/A"} <br />
              <strong>Preferred Hotel:</strong> {trip.hotel_name || "N/A"} <br />
              <strong>Status:</strong> {trip.status} <br />
              <strong>Notes:</strong> {trip.notes || "N/A"}
            </Card.Text>
          </Card.Body>
        </Card>

        <div className="mt-4">
          <h4>Your Reviews</h4>
          <ReviewList tripId={id} />
          <div className="mt-3">
            <h5>Add a Review</h5>
            <ReviewForm tripId={id} />
          </div>
        </div>
      </Container>
    </div>
  );
}
