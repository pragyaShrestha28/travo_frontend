import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Badge, Row, Col, Spinner } from "react-bootstrap";
import Sidebar from "../../components/Sidebar";
import { getAttractionDetail } from "../../services/api";

const CATEGORY_LABELS = {
  sightseeing: "Sightseeing",
  adventure: "Adventure",
  cultural: "Cultural",
  spiritual: "Spiritual",
  nature: "Nature & Wildlife",
};

const fallbackImage = "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=80";

export default function AttractionDetailPage() {
  const { id } = useParams();
  const [attraction, setAttraction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAttractionDetail(id)
      .then((data) => setAttraction(data))
      .catch((err) => {
        console.error(err);
        setAttraction(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner animation="border" className="mt-5" />;
  if (!attraction) return <p className="mt-5 text-center">Attraction not found.</p>;

  const highlights = Array.isArray(attraction.highlights)
    ? attraction.highlights
    : typeof attraction.highlights === "string"
      ? attraction.highlights.split("\n").map((line) => line.trim()).filter(Boolean)
      : [];
  const tips = Array.isArray(attraction.travel_tips)
    ? attraction.travel_tips
    : typeof attraction.travel_tips === "string"
      ? attraction.travel_tips.split("\n").map((line) => line.trim()).filter(Boolean)
      : [];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <h2>{attraction.name}</h2>
            <p className="mb-0 text-muted">
              {attraction.city}
              {attraction.region ? ` · ${attraction.region}` : ""}
            </p>
          </div>
          <Badge bg="info" className="fs-6">
            {CATEGORY_LABELS[attraction.category]}
          </Badge>
        </div>

        <Card className="stat-card overflow-hidden mb-4">
          <div style={{ maxHeight: 320, overflow: "hidden" }}>
            <img
              src={attraction.image_url || fallbackImage}
              alt={attraction.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                e.currentTarget.src = fallbackImage;
              }}
            />
          </div>
          <Card.Body>
            <Card.Text style={{ whiteSpace: "pre-line" }}>{attraction.description}</Card.Text>
            {attraction.best_time_to_visit && (
              <p>
                <strong>Best time to visit:</strong> {attraction.best_time_to_visit}
              </p>
            )}
          </Card.Body>
        </Card>

        <Row className="g-3">
          <Col md={6}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Highlights</Card.Title>
                <ul className="mb-0">
                  {highlights.length ? (
                    highlights.map((point, idx) => <li key={idx}>{point}</li>)
                  ) : (
                    <li>No highlights listed.</li>
                  )}
                </ul>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Travel Tips</Card.Title>
                <ul className="mb-0">
                  {tips.length ? tips.map((tip, idx) => <li key={idx}>{tip}</li>) : <li>No tips available.</li>}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}


