import React, { useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";
import { createTrip } from "../../services/api";

export default function TripCreateModal({ show, onHide, onCreated }) {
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
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await createTrip({
        ...formData,
        number_of_people: Number(formData.number_of_people || 1),
      });
      onCreated?.();
      onHide?.();
    } catch (err) {
      setError(err?.message || "Failed to create trip");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered size="sm">
      <Modal.Header closeButton>
        <Modal.Title>Add Trip</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger" className="mb-2">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-2">
            <Form.Label>Title</Form.Label>
            <Form.Control name="title" value={formData.title} onChange={handleChange} placeholder="Optional" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Destination</Form.Label>
            <Form.Control name="destination" value={formData.destination} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Start</Form.Label>
            <Form.Control type="date" name="start_date" value={formData.start_date} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>End</Form.Label>
            <Form.Control type="date" name="end_date" value={formData.end_date} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>People</Form.Label>
            <Form.Control type="number" min="1" name="number_of_people" value={formData.number_of_people} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Hotel</Form.Label>
            <Form.Control name="hotel_name" value={formData.hotel_name} onChange={handleChange} placeholder="Optional" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control as="textarea" name="notes" value={formData.notes} onChange={handleChange} placeholder="Optional" />
          </Form.Group>
          <div className="d-flex justify-content-end gap-2">
            <Button variant="secondary" onClick={onHide} disabled={submitting}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={submitting}>{submitting ? "Adding..." : "Add"}</Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}


