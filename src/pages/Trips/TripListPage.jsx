import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { getTrips } from "../../services/api";
import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import TripCreateModal from "./TripCreateModal";

export default function TripListPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    getTrips()
      .then((res) => setTrips(Array.isArray(res) ? res : (res?.results || [])))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner animation="border" className="mt-5" />;

  return (
    <div style={{ display: "flex" }}>

      <Sidebar />

      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header">
          <h2>All Trips</h2>
          <p>Browse and manage your planned journeys.</p>
        </div>
        <div className="d-flex gap-2 mb-3">
          <Button as={Link} to="/trips/add" variant="outline-primary">
            Open Full Form
          </Button>
          <Button onClick={() => setShowCreate(true)} variant="primary">
            Quick Add
          </Button>
        </div>
        <Row className="g-3">
          {trips.map((trip) => (
            <Col md={4} key={trip.id}>
              <Card className="stat-card">
                <Card.Body>
                  <Card.Title>{trip.title || trip.destination}</Card.Title>
                  <Card.Text>
                    <strong>Destination:</strong> {trip.destination} <br />
                    <strong>Start:</strong> {trip.start_date} <br />
                    <strong>End:</strong> {trip.end_date} <br />
                    <strong>People:</strong> {trip.number_of_people} <br />
                    <strong>Status:</strong> {trip.status}
                  </Card.Text>
                  <Button as={Link} to={`/trips/${trip.id}`} variant="secondary">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <TripCreateModal
          show={showCreate}
          onHide={() => setShowCreate(false)}
          onCreated={async () => {
            const res = await getTrips();
            setTrips(Array.isArray(res) ? res : (res?.results || []));
          }}
        />
      </Container>
    </div>
  );
}
