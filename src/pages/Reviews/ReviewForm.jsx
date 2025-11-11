import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { addReview } from "../../services/api";

export default function ReviewForm({ tripId }) {
  const [formData, setFormData] = useState({ rating: 5, comment: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    addReview({ ...formData, trip: tripId, rating: Number(formData.rating) })
      .then(() => setMessage("Review submitted"))
      .catch(() => setMessage("Error submitting review"));
  };

  return (
    <Form onSubmit={handleSubmit}>
      {message && <Alert>{message}</Alert>}
      <Form.Group className="mb-2">
        <Form.Label>Rating (1–10)</Form.Label>
        <Form.Control type="number" name="rating" min="1" max="10" value={formData.rating} onChange={handleChange} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Comment</Form.Label>
        <Form.Control as="textarea" name="comment" value={formData.comment} onChange={handleChange} />
      </Form.Group>
      <Button type="submit">Submit Review</Button>
    </Form>
  );
}
