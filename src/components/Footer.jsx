import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer text-center text-white py-3">
      © {new Date().getFullYear()} Travel Nepal | Explore, Discover, Stay
    </footer>
  );
}
