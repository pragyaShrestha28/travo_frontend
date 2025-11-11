import React, { useEffect, useState } from "react";
import { getReviews } from "../../services/api";
import { Card, Spinner } from "react-bootstrap";

export default function ReviewList({ tripId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    getReviews().then((res) => {
      const list = Array.isArray(res) ? res : (res?.results || []);
      setReviews(list.filter((r) => String(r.trip) === String(tripId)));
    });
  }, [tripId]);

  if (!reviews.length) return <div>No reviews yet.</div>;

  return (
    <div className="d-flex flex-column gap-2">
      {reviews.map((r) => (
        <Card key={r.id}>
          <Card.Body>
            <strong>Rating:</strong> {r.rating} <br />
            <strong>Comment:</strong> {r.comment}
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}
