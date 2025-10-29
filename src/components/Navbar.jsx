import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import logo from "../assets/Logo.jpg";

export default function NavigationBar() {
  const navigate = useNavigate();

  return (
    <Navbar expand="lg" className="travel-navbar" fixed="top">
      <Container>
        <Navbar.Brand onClick={() => navigate("/")} className="brand">
          <img src={logo} alt="Travel Logo" className="brand-logo" />
          <span className="brand-name">Travo</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar" className="justify-content-end">
          <Nav>
            <Button
              variant="outline-primary"
              className="mx-2"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
            <Button variant="primary" onClick={() => navigate("/signup")}>
              Register
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
