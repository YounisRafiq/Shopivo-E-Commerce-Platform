import React, { useState } from "react"; 
import './Navbar.css'
const Navbar = ({ setCategory }) => {
  const [active, setActive] = useState("");

  const categories = ["men's clothing", "women's clothing", "jewlery", "electronics"];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark position-fixed w-100 z-1">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold fs-2 ms-4" href="#">Shop<span className="text-warning" style={{fontStyle : 'italic'}}>ivo</span></a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto gap-4 fw-bold mb-2 mb-lg-0" style={{marginRight : '40px'}}>
            {categories.map((cat) => (
              <li key={cat} className="nav-item" style={{fontSize : '17px'}}>
                <button
                  className={`nav-link btn btn-link ${active === cat ? "active text-warning" : "text-white"}`}
                  onClick={() => {
                    setCategory(cat);
                    setActive(cat);
                  }}
                  style={{ textDecoration: "none" }}
                >
                  {cat === "jewlery" ? "Jewelry" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              </li>
            ))}
          </ul>

         
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
