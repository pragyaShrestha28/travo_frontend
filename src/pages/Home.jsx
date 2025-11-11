import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Spinner, Form, Alert } from "react-bootstrap";
import {
  getDashboardStats,
  getTrips,
  getRecommendedHotels,
  getPersonalizedHotels,
  getAttractions,
  getHotels,
} from "../services/api";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Home() {
  const [stats, setStats] = useState({ users: 0, trips: 0, hotels: 0 });
  const [trips, setTrips] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [personalized, setPersonalized] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [searchType, setSearchType] = useState("hotels");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [lastSearchType, setLastSearchType] = useState("hotels");

  useEffect(() => {
    Promise.all([
      getDashboardStats(),
      getTrips().catch(() => []),
      getRecommendedHotels().catch(() => []),
      getPersonalizedHotels().catch(() => []),
    ])
      .then(([statsData, tripsData, hotelsData, pData]) => {
        const safeStats = {
          users: statsData.users ?? statsData.total_users ?? 0,
          trips: statsData.trips ?? statsData.total_trips ?? 0,
          hotels: statsData.hotels ?? statsData.total_hotels ?? 0,
        };
        setStats(safeStats);
        const tripsArray = Array.isArray(tripsData) ? tripsData : (tripsData?.results || []);
        setTrips(tripsArray.slice(-3).reverse());
        setHotels((hotelsData || []).slice(0, 3));
        setPersonalized((pData || []).slice(0, 3));
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchLoading(true);
    setSearchError("");
    setSearchPerformed(false);
    try {
      let results = [];
      if (searchType === "hotels") {
        const data = await getHotels({ search: searchQuery });
        results = Array.isArray(data.results) ? data.results : data;
      } else if (searchType === "things") {
        const data = await getAttractions({ search: searchQuery });
        results = Array.isArray(data.results) ? data.results : data;
      } else if (searchType === "trips") {
        const data = await getTrips();
        if (data?.detail) {
          throw new Error("Log in to search your trips or try another category.");
        }
        const list = Array.isArray(data) ? data : (data?.results || []);
        results = list.filter((trip) =>
          `${trip.destination} ${trip.title || ""}`.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      setSearchResults(results.slice(0, 6));
      setLastSearchType(searchType);
      setSearchPerformed(true);
    } catch (err) {
      setSearchError(
        searchType === "trips"
          ? "Log in to search your trips or try another category."
          : err.message || "Something went wrong. Please try again."
      );
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const renderSearchCard = (item) => {
    if (lastSearchType === "hotels") {
      const image =
        `/images/Hotels/${(item.name || "").toLowerCase().includes("yeti") ? "yak_and_yeti.jpeg" : (item.name || "").toLowerCase().includes("dwarika") ? "Dwarika.jpeg" : (item.name || "").toLowerCase().includes("mystic") ? "Mystic_mountain.jpeg" : (item.name || "").toLowerCase().includes("temple") ? "temple-tree-resort-spa.jpg" : (item.name || "").toLowerCase().includes("meghauli") ? "megauli_serai.jpeg" : (item.name || "").toLowerCase().includes("marriot") ? "Marriot.jpeg" : "boudhnath_stupa.jpg"}`;
      return (
        <Card className="stat-card overflow-hidden h-100" key={`hotel-${item.id}`}>
          <div style={{ height: 140, overflow: "hidden" }}>
            <img
              src={image}
              alt={item.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => { e.currentTarget.src = "/images/boudhnath_stupa.jpg"; }}
            />
          </div>
          <Card.Body>
            <Card.Title>{item.name}</Card.Title>
            <Card.Text className="small text-muted">
              {item.city}
              <br />
              Rating: {item.rating ?? "N/A"}
            </Card.Text>
            <Button as={Link} to={`/hotels/${item.id}`} size="sm" variant="secondary">
              View hotel
            </Button>
          </Card.Body>
        </Card>
      );
    }

    if (lastSearchType === "things") {
      return (
        <Card className="stat-card overflow-hidden h-100" key={`attraction-${item.id}`}>
          <div style={{ height: 140, overflow: "hidden" }}>
            <img
              src={item.image_url || "/public/images/Hotels/hotel4.jpg"}
              alt={item.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <Card.Body>
            <Card.Title>{item.name}</Card.Title>
            <Card.Text className="small text-muted">
              {item.city}
            </Card.Text>
            <Button as={Link} to={`/attractions/${item.id}`} size="sm" variant="secondary">
              View details
            </Button>
          </Card.Body>
        </Card>
      );
    }

    return (
      <Card className="stat-card h-100" key={`trip-${item.id}`}>
        <Card.Body>
          <Card.Title>{item.destination}</Card.Title>
          <Card.Text className="small text-muted">
            {item.start_date} - {item.end_date}
            <br />
            {item.status && `Status: ${item.status}`}
          </Card.Text>
          <Button as={Link} to={`/trips/${item.id}`} size="sm" variant="secondary">
            View trip
          </Button>
        </Card.Body>
      </Card>
    );
  };

  if (loading) return <Spinner animation="border" className="mt-5" />;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <Container fluid style={{ padding: "0" }}>
        <div style={{ position: "relative", height: 320, overflow: "hidden" }}>
          <img
            src="/images/bg-login.jpg"
            alt="Nepal"
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.7)" }}
            onError={(e) => { e.currentTarget.src = "/images/boudhnath_stupa.jpg"; }}
          />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", color: "#fff", textAlign: "center", padding: 16, gap: 16 }}>
            <div>
              <h1 className="mb-2" style={{ textShadow: "0 2px 8px rgba(0,0,0,.4)" }}>Explore Nepal with Travo</h1>
              <p style={{ maxWidth: 720, margin: "0 auto", textShadow: "0 2px 8px rgba(0,0,0,.4)" }}>Plan trips, discover hotels, and track your journeys in one place.</p>
            </div>
            <Form onSubmit={handleSearch} className="bg-white p-3 rounded shadow" style={{ maxWidth: 720, width: "100%" }}>
              <Row className="g-2 align-items-center">
                <Col sm={3}>
                  <Form.Select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                    <option value="hotels">Hotels</option>
                    <option value="things">Things to Do</option>
                    <option value="trips">My Trips</option>
                  </Form.Select>
                </Col>
                <Col sm={7}>
                  <Form.Control
                    placeholder="Where to? e.g. Kathmandu, Pokhara, Everest"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </Col>
                <Col sm={2}>
                  <Button type="submit" variant="primary" className="w-100" disabled={searchLoading}>
                    {searchLoading ? "Searching..." : "Search"}
                  </Button>
                </Col>
              </Row>
            </Form>
            <div className="d-flex gap-2">
              <Button as={Link} to="/trips" variant="light">Plan a Trip</Button>
              <Button as={Link} to="/hotels" variant="outline-light">Browse Hotels</Button>
              <Button as={Link} to="/things-to-do" variant="outline-light">Things to Do</Button>
            </div>
          </div>
        </div>

        <div style={{ padding: "20px" }}>
        {searchError && (
          <Alert variant="warning" className="mt-3">
            {searchError}
          </Alert>
        )}
        {searchPerformed && !searchLoading && (
          <div className="mt-4">
            <h3 className="section-title">
              Search results for “{searchQuery}” ({lastSearchType === "things" ? "Things to Do" : lastSearchType === "hotels" ? "Hotels" : "My Trips"})
            </h3>
            {searchResults.length === 0 ? (
              <p className="text-muted">No matches found. Try another keyword or category.</p>
            ) : (
              <Row className="g-3">
                {searchResults.map((item) => (
                  <Col md={4} key={`${lastSearchType}-${item.id}`}>
                    {renderSearchCard(item)}
                  </Col>
                ))}
              </Row>
            )}
          </div>
        )}

        {String(role).toLowerCase() === "admin" && (
          <Row className="mt-4">
            <Col md={4}>
              <Card className="mb-3 stat-card" bg="primary" text="white">
                <Card.Body>
                  <Card.Title>Total Users</Card.Title>
                  <Card.Text style={{ fontSize: "1.5rem" }}>{stats.users}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="mb-3 stat-card" bg="success" text="white">
                <Card.Body>
                  <Card.Title>Total Trips</Card.Title>
                  <Card.Text style={{ fontSize: "1.5rem" }}>{stats.trips}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="mb-3 stat-card" bg="warning" text="white">
                <Card.Body>
                  <Card.Title>Total Hotels</Card.Title>
                  <Card.Text style={{ fontSize: "1.5rem" }}>{stats.hotels}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        <h3 className="mt-4 section-title">Recent Trips</h3>
        <Row className="g-3">
          {trips.length > 0 ? trips.map((trip) => (
            <Col md={4} key={trip.id}>
              <Card className="stat-card">
                <Card.Body>
                  <Card.Title>{trip.destination}</Card.Title>
                  <Card.Text>
                    {trip.start_date} - {trip.end_date}
                  </Card.Text>
                  <Button as={Link} to={`/trips/${trip.id}`} variant="secondary">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          )) : <p>No recent trips.</p>}
        </Row>

        <h3 className="mt-4 section-title">Recommended Hotels</h3>
        <Row className="g-3">
          {hotels.length > 0 ? hotels.map((hotel) => (
            <Col md={4} key={hotel.id}>
              <Card className="stat-card overflow-hidden">
                <div style={{ height: 160, overflow: "hidden" }}>
                  <img
                    src={hotel.image_url || "/images/boudhnath_stupa.jpg"}
                    alt={hotel.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => { e.currentTarget.src = "/images/boudhnath_stupa.jpg"; }}
                  />
                </div>
                <Card.Body>
                  <Card.Title>{hotel.name}</Card.Title>
                  <Card.Text>
                    <strong>City:</strong> {hotel.city || hotel.location} <br />
                    <strong>Rating:</strong> {hotel.rating ?? hotel.stars ?? "N/A"}
                  </Card.Text>
                  <Button as={Link} to={`/hotels/${hotel.id}`} variant="secondary">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          )) : <p>No recommended hotels.</p>}
        </Row>

        {personalized.length > 0 && (
          <>
            <h3 className="mt-4 section-title">Recommended for You</h3>
            <Row className="g-3">
              {personalized.map((hotel) => (
                <Col md={4} key={hotel.id}>
                  <Card className="stat-card overflow-hidden">
                    <div style={{ height: 160, overflow: "hidden" }}>
                      <img
                        src={hotel.image_url || "/images/boudhnath_stupa.jpg"}
                        alt={hotel.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        onError={(e) => { e.currentTarget.src = "/images/boudhnath_stupa.jpg"; }}
                      />
                    </div>
                    <Card.Body>
                      <Card.Title>{hotel.name}</Card.Title>
                      <Card.Text>
                        <strong>City:</strong> {hotel.city} <br />
                        <strong>Rating:</strong> {hotel.rating}
                      </Card.Text>
                      <Button as={Link} to={`/hotels/${hotel.id}`} variant="secondary">
                        View Details
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </>
        )}
        </div>
      </Container>
    </div>
  );
}
