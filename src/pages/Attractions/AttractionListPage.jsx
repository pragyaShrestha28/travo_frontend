import React, { useEffect, useMemo, useState } from "react";
import { Container, Row, Col, Card, Form, Badge, Spinner, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { getAttractions } from "../../services/api";

const CATEGORY_LABELS = {
  sightseeing: "Sightseeing",
  adventure: "Adventure",
  cultural: "Cultural",
  spiritual: "Spiritual",
  nature: "Nature & Wildlife",
};

const getImageForAttraction = (name = "") => {
  const lower = name.toLowerCase();
  const param = "?auto=format&fit=crop&w=1200&q=80";
  if (lower.includes("everest")) return `https://images.unsplash.com/photo-1543248939-ff40856f65d4${param}`;
  if (lower.includes("pashupatinath")) return `https://images.unsplash.com/photo-1580202434056-7bc77119bc4b${param}`;
  if (lower.includes("swayambhunath") || lower.includes("monkey")) return `https://images.unsplash.com/photo-1544986581-efac024faf62${param}`;
  if (lower.includes("boudha") || lower.includes("boudhanath")) return `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee${param}`;
  if (lower.includes("pokhara") || lower.includes("phewa")) return `https://images.unsplash.com/photo-1545127398-14699f92334f${param}`;
  if (lower.includes("sarangkot")) return `https://images.unsplash.com/photo-1549888834-5b7a5f962f8f${param}`;
  if (lower.includes("chitwan")) return `https://images.unsplash.com/photo-1489515217757-5fd1be406fef${param}`;
  if (lower.includes("bhaktapur")) return `https://www.pexels.com/photo/man-in-traditional-clothing-with-golden-hat-in-festival-18465378/${param}`;
  return `https://images.unsplash.com/photo-1528127269322-539801943592${param}`;
};

export default function AttractionListPage() {
  const [loading, setLoading] = useState(true);
  const [attractions, setAttractions] = useState([]);
  const [allCities, setAllCities] = useState([]);
  const [cityFilter, setCityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const role = (localStorage.getItem("role") || "").toLowerCase();

  const fetchData = async (options = {}) => {
    setLoading(true);
    try {
      const data = await getAttractions(options);
      const list = Array.isArray(data.results) ? data.results : data;
      setAttractions(list);
      if (Object.keys(options).length === 0) {
        const unique = Array.from(new Set(list.map((a) => a.city))).sort();
        setAllCities(unique);
      }
    } catch (err) {
      console.error(err);
      setAttractions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilterChange = (nextCity, nextCategory, nextSearch) => {
    const params = {};
    if (nextCity) params.city = nextCity;
    if (nextCategory) params.category = nextCategory;
    if (nextSearch) params.search = nextSearch;
    fetchData(params);
  };

  const cities = useMemo(() => {
    if (allCities.length) return allCities;
    const unique = new Set(attractions.map((a) => a.city));
    return Array.from(unique).sort();
  }, [allCities, attractions]);

  if (loading) return <Spinner animation="border" className="mt-5" />;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <div className="page-header">
          <h2>Things to Do in Nepal</h2>
          <p>Discover cultural landmarks, spiritual sites, adventures, and natural escapes.</p>
          {role === "admin" && (
            <Button as={Link} to="/things-to-do/add" variant="primary">
              Add Attraction
            </Button>
          )}
        </div>

        <Card className="mb-3 p-3">
          <Row className="g-3 align-items-end">
            <Col md={4}>
              <Form.Label className="text-muted">City</Form.Label>
              <Form.Select
                value={cityFilter}
                onChange={(e) => {
                  const value = e.target.value;
                  setCityFilter(value);
                  handleFilterChange(value, categoryFilter, searchTerm);
                }}
              >
                <option value="">All cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={4}>
              <Form.Label className="text-muted">Category</Form.Label>
              <Form.Select
                value={categoryFilter}
                onChange={(e) => {
                  const value = e.target.value;
                  setCategoryFilter(value);
                  handleFilterChange(cityFilter, value, searchTerm);
                }}
              >
                <option value="">All categories</option>
                {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={4}>
              <Form.Label className="text-muted">Search</Form.Label>
              <div className="d-flex gap-2">
                <Form.Control
                  type="text"
                  placeholder="Search attractions"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleFilterChange(cityFilter, categoryFilter, e.target.value);
                    }
                  }}
                />
                <Button
                  variant="primary"
                  onClick={() => handleFilterChange(cityFilter, categoryFilter, searchTerm)}
                >
                  Go
                </Button>
              </div>
            </Col>
          </Row>
        </Card>

        <Row className="g-3">
          {attractions.length === 0 && <p>No attractions found. Try adjusting your filters.</p>}
          {attractions.map((attraction) => (
            <Col md={4} key={attraction.id}>
              <Card className="stat-card h-100 overflow-hidden">
                <div style={{ height: 180, overflow: "hidden" }}>
                  <img
                    src={attraction.image_url || getImageForAttraction(attraction.name)}
                    alt={attraction.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => {
                      e.currentTarget.src = getImageForAttraction(attraction.name);
                    }}
                  />
                </div>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <Card.Title className="mb-0">{attraction.name}</Card.Title>
                      <small className="text-muted">{attraction.city}</small>
                    </div>
                    <Badge bg="info">{CATEGORY_LABELS[attraction.category]}</Badge>
                  </div>
                  <Card.Text className="text-muted" style={{ minHeight: 72 }}>
                    {attraction.description.length > 120
                      ? `${attraction.description.slice(0, 120)}…`
                      : attraction.description}
                  </Card.Text>
                  <Link to={`/attractions/${attraction.id}`} className="btn btn-outline-primary btn-sm">
                    View details
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}


