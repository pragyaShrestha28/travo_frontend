import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
import Sidebar from "../components/Sidebar";
import { getDashboardStats } from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, trips: 0, hotels: 0 });
  const [loading, setLoading] = useState(true);
  const username = localStorage.getItem("username") || "Admin";

  useEffect(() => {
    getDashboardStats()
      .then((data) => setStats({
        users: data.users ?? data.total_users ?? 0,
        trips: data.trips ?? data.total_trips ?? 0,
        hotels: data.hotels ?? data.total_hotels ?? 0,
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
            <p className="mb-0">Manage users, trips, and hotels across the platform.</p>
          </div>
        </div>
        <Row className="mt-4">
          <Col md={4}>
            <Card bg="primary" text="white" className="mb-3 stat-card">
              <Card.Body>
                <Card.Title>Total Users</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem" }}>{stats.users}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card bg="success" text="white" className="mb-3 stat-card">
              <Card.Body>
                <Card.Title>Total Trips</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem" }}>{stats.trips}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card bg="warning" text="white" className="mb-3 stat-card">
              <Card.Body>
                <Card.Title>Total Hotels</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem" }}>{stats.hotels}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

