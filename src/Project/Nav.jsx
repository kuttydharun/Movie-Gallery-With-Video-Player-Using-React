import React from "react";
import { Link } from "react-router-dom";
import "../New_style/Home.scss";


export default function Nav() {
  return (
    <div>
    <nav className="navbar">
      <h2 className="logo">Cini Club</h2>

      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/serial">Serial</Link></li>
        <li><Link to="/sports">Sports</Link></li>
      </ul>
    </nav>

      
    </div>
    
  );
}
