import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
import Sidebar from "../components/Sidebar";
import { getDashboardStats } from "../services/api";


export default function Dashboard() {
  const [stats, setStats] = useState({ trips: 0, upcoming_trips: 0 });
  const [loading, setLoading] = useState(true);
  const username = localStorage.getItem("username") || "User";

  useEffect(() => {
    getDashboardStats()
      .then((data) => setStats({
        trips: data.total_trips ?? data.trips ?? 0,
        upcoming_trips: data.upcoming_trips ?? 0,
      }))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner animation="border" className="mt-5" />;

  return (
    <div style={{ display: "flex" }}>

      <Sidebar />


      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header d-flex align-items-baseline justify-content-between">
          <div>
            <h2>Welcome, {username}</h2>
            <p className="mb-0">Here’s what’s happening in your account.</p>
          </div>
        </div>
        <Row className="mt-4">
          <Col md={6}>
            <Card bg="success" text="white" className="mb-3 stat-card">
              <Card.Body>
                <Card.Title>Your Trips</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem" }}>{stats.trips}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card bg="info" text="white" className="mb-3 stat-card">
              <Card.Body>
                <Card.Title>Upcoming Trips</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem" }}>{stats.upcoming_trips}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row className="mt-2">
          <Col md={6}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>Plan your next trip</Card.Title>
                <Card.Text>Quickly add a new trip and start organizing.</Card.Text>
                <a className="btn btn-primary" href="/trips/add">Add Trip</a>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>Discover hotels</Card.Title>
                <Card.Text>Explore recommended places to stay across Nepal.</Card.Text>
                <a className="btn btn-outline-primary" href="/hotels">Browse Hotels</a>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
