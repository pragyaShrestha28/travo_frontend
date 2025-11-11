import React from "react";

export default function Footer() {
  return (
    <footer style={{ background: "#0f172a", color: "#e2e8f0" }}>
      <div className="container py-4" style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="mb-2" style={{ color: "#fff" }}>Travo</h5>
            <p className="mb-0">Plan trips and discover hotels across Nepal.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h6 className="mb-2" style={{ color: "#fff" }}>Explore</h6>
            <ul className="list-unstyled small mb-0">
              <li><a href="/trips" className="text-decoration-none" style={{ color: "#e2e8f0" }}>Trips</a></li>
              <li><a href="/hotels" className="text-decoration-none" style={{ color: "#e2e8f0" }}>Hotels</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h6 className="mb-2" style={{ color: "#fff" }}>Contact</h6>
            <ul className="list-unstyled small mb-0">
              <li>Kathmandu, Nepal</li>
              <li>support@travo.example</li>
            </ul>
          </div>
        </div>
        <div className="border-top mt-3 pt-3 small text-center" style={{ borderColor: "#334155 !important" }}>
          &copy; {new Date().getFullYear()} Travo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
