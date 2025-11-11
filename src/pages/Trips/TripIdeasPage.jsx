import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import Sidebar from "../../components/Sidebar";

const TRIP_IDEAS = [
  {
    id: 1,
    title: "Kathmandu Heritage & Culture (3 Days)",
    duration: "3 days · Easy pace",
    cities: ["Kathmandu", "Bhaktapur", "Patan"],
    highlights: [
      "Swayambhunath sunrise and Kathmandu Durbar Square",
      "Guided walk through Bhaktapur Durbar Square & pottery lane",
      "Evening aarti at Pashupatinath and dinner in Thamel",
    ],
    best_time: "October to April",
    image: "https://images.unsplash.com/photo-1583083527882-4bee9aba2eea?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 2,
    title: "Pokhara Adventure & Lakeside Escape (4 Days)",
    duration: "4 days · Moderate",
    cities: ["Pokhara", "Sarangkot"],
    highlights: [
      "Paragliding over Phewa Lake and Annapurna range",
      "Boating to Tal Barahi temple and World Peace Pagoda hike",
      "Sunrise at Sarangkot with Himalayan panorama",
    ],
    best_time: "September to November",
    image: "https://images.unsplash.com/photo-1545243424-0ce743321e11?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 3,
    title: "Chitwan Jungle Safari (3 Days)",
    duration: "3 days · Wildlife",
    cities: ["Chitwan"],
    highlights: [
      "Jeep safari through Chitwan National Park spotting rhinos",
      "Canoeing along Rapti River and bird watching",
      "Evening Tharu cultural dance and village walk",
    ],
    best_time: "October to March",
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a862ef?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 4,
    title: "Everest View Trek (5 Days)",
    duration: "5 days · Adventure trekking",
    cities: ["Lukla", "Namche Bazaar", "Everest View Hotel"],
    highlights: [
      "Scenic flight to Lukla and trek to Phakding",
      "Acclimatization day in Namche with museum visit",
      "Everest viewpoint hike with panoramic mountain vistas",
    ],
    best_time: "March-May & October-November",
    image: "https://images.unsplash.com/photo-1534409952862-ab248a05bfb3?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function TripIdeasPage() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header">
          <h2>Nepal Trip Ideas</h2>
          <p>Curated itineraries to inspire your next adventure across Nepal.</p>
        </div>

        <Row className="g-3">
          {TRIP_IDEAS.map((trip) => (
            <Col md={6} key={trip.id}>
              <Card className="stat-card overflow-hidden h-100">
                <div style={{ height: 200, overflow: "hidden" }}>
                  <img
                    src={trip.image}
                    alt={trip.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="mb-0">{trip.title}</Card.Title>
                    <Badge bg="success">{trip.duration}</Badge>
                  </div>
                  <div className="mb-2 small text-muted">
                    {trip.cities.map((city) => (
                      <Badge key={city} bg="light" text="dark" className="me-1">
                        {city}
                      </Badge>
                    ))}
                  </div>
                  <ul className="small flex-grow-1">
                    {trip.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  <p className="small text-muted mb-0">
                    <strong>Best time:</strong> {trip.best_time}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}


