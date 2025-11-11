// import React from "react";
// import { Navbar, Nav, Container, Button } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import "../styles/Navbar.css";
// import logo from "../assets/Logo.jpg";

// export default function NavigationBar() {
//   const navigate = useNavigate();

//   return (
//     <Navbar expand="lg" className="travel-navbar" fixed="top">
//       <Container>
//         <Navbar.Brand onClick={() => navigate("/")} className="brand">
//           <img src={logo} alt="Travel Logo" className="brand-logo" />
//           <span className="brand-name">Travo</span>
//         </Navbar.Brand>

//         <Navbar.Toggle aria-controls="main-navbar" />
//         <Navbar.Collapse id="main-navbar" className="justify-content-end">
//           <Nav>
//             <Button
//               variant="outline-primary"
//               className="mx-2"
//               onClick={() => navigate("/login")}
//             >
//               Login
//             </Button>
//             <Button variant="primary" onClick={() => navigate("/signup")}>
//               Register
//             </Button>
//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar as BootstrapNavbar, Nav, Container, Button } from "react-bootstrap";
import { logoutUser } from "../services/auth";
import logo from "../assets/Logo.jpg";

export default function Navbar() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("accessToken"))
  );
  const location = useLocation();
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [username, setUsername] = useState(localStorage.getItem("username") || "");

  useEffect(() => {
    setIsAuthenticated(Boolean(localStorage.getItem("accessToken")));
    setRole(localStorage.getItem("role") || "");
    setUsername(localStorage.getItem("username") || "");
  }, [location]);

  const handleLogout = () => {
    logoutUser();
    window.location.href = "/login";
  };

  return (
    <BootstrapNavbar expand="lg" className="shadow-sm" style={{ background: "linear-gradient(90deg, #0d6efd, #6610f2)" }} sticky="top">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 text-white">
          <img src={logo} alt="Travo" style={{ width: 32, height: 32, borderRadius: 6, objectFit: "cover" }} />
          <span style={{ fontWeight: 700, letterSpacing: "0.3px" }}>Travo</span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/trip-ideas" className="text-white">Trip Ideas</Nav.Link>
            <Nav.Link as={Link} to="/trips" className="text-white">Trips</Nav.Link>
            <Nav.Link as={Link} to="/hotels" className="text-white">Hotels</Nav.Link>
            <Nav.Link as={Link} to="/things-to-do" className="text-white">Things to Do</Nav.Link>
            {isAuthenticated ? (
              <div className="d-flex align-items-center gap-2 ms-2">
                <span className="text-white-50 small">Hi, {username || "User"}</span>
                <Button as={Link} to="/dashboard" size="sm" variant="light">
                  {role?.toLowerCase() === "admin" ? "Admin" : "Dashboard"}
                </Button>
                <Button onClick={handleLogout} size="sm" variant="outline-light">Logout</Button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2 ms-2">
                <Button as={Link} to="/login" size="sm" variant="outline-light">Login</Button>
                <Button as={Link} to="/signup" size="sm" variant="light">Signup</Button>
              </div>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
