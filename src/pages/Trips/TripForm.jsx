import React, { useState } from "react";
import { Form, Button, Alert, Container, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { createTrip } from "../../services/api";

export default function TripForm() {
  const [formData, setFormData] = useState({
    title: "",
    destination: "",
    start_date: "",
    end_date: "",
    number_of_people: 1,
    hotel_name: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTrip({
        ...formData,
        // defensively coerce number
        number_of_people: Number(formData.number_of_people || 1),
      }); 
      setSuccess("Trip added successfully!");
      setError("");
      setTimeout(() => navigate("/trips"), 1000);
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to add trip. Try again.");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header">
          <h2>Add New Trip</h2>
          <p>Fill in details to plan your next journey.</p>
        </div>
        <Card className="p-4 stat-card">
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                placeholder="e.g. Kathmandu long weekend"
                value={formData.title}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Destination</Form.Label>
              <Form.Control
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Number of People</Form.Label>
              <Form.Control
                type="number"
                name="number_of_people"
                min="1"
                value={formData.number_of_people}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Preferred Hotel (optional)</Form.Label>
              <Form.Control
                type="text"
                name="hotel_name"
                value={formData.hotel_name}
                onChange={handleChange}
                placeholder="Hotel name"
              />
            </Form.Group>

            <Button type="submit" variant="primary">Add Trip</Button>
          </Form>
        </Card>
      </Container>
    </div>
  );
}
