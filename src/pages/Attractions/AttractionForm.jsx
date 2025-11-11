import React, { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { createAttraction } from "../../services/api";

const CATEGORY_OPTIONS = [
  { value: "sightseeing", label: "Sightseeing" },
  { value: "adventure", label: "Adventure" },
  { value: "cultural", label: "Cultural" },
  { value: "spiritual", label: "Spiritual" },
  { value: "nature", label: "Nature & Wildlife" },
];

export default function AttractionForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    region: "",
    category: "sightseeing",
    description: "",
    highlights: "",
    best_time_to_visit: "",
    travel_tips: "",
    image_url: "",
    latitude: "",
    longitude: "",
    is_featured: false,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : (name === "latitude" || name === "longitude") && value !== ""
            ? Number(value)
            : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await createAttraction(formData);
      setSuccess("Attraction added successfully!");
      setTimeout(() => navigate("/things-to-do"), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header">
          <h2>Add a New Attraction</h2>
          <p>Share a new experience or landmark to inspire travelers in Nepal.</p>
        </div>
        <Card className="p-4 stat-card">
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>City</Form.Label>
              <Form.Control
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Region</Form.Label>
              <Form.Control
                name="region"
                value={formData.region}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Highlights (one per line)</Form.Label>
              <Form.Control
                as="textarea"
                name="highlights"
                rows={3}
                value={formData.highlights}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Best Time to Visit</Form.Label>
              <Form.Control
                name="best_time_to_visit"
                value={formData.best_time_to_visit}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Travel Tips (one per line)</Form.Label>
              <Form.Control
                as="textarea"
                name="travel_tips"
                rows={3}
                value={formData.travel_tips}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3 d-flex gap-3">
              <div style={{ flex: 1 }}>
                <Form.Label>Latitude</Form.Label>
                <Form.Control
                  name="latitude"
                  type="number"
                  step="any"
                  value={formData.latitude}
                  onChange={handleChange}
                />
              </div>
              <div style={{ flex: 1 }}>
                <Form.Label>Longitude</Form.Label>
                <Form.Control
                  name="longitude"
                  type="number"
                  step="any"
                  value={formData.longitude}
                  onChange={handleChange}
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-3 form-check">
              <Form.Check
                type="checkbox"
                label="Feature this attraction"
                name="is_featured"
                checked={formData.is_featured}
                onChange={handleChange}
              />
            </Form.Group>

            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Saving..." : "Add Attraction"}
            </Button>
          </Form>
        </Card>
      </Container>
    </div>
  );
}


