import React from "react";

const Navigation = () => {
  return (
    <nav className="container">
      <div className="logo">
        <img src="/images/brand_logo.png" alt="logo" />
      </div>
      <ul>
        <li>
          <a href="#" id="ok">
            Menu
          </a>
        </li>
        <li>
          <a href="#" id="ok">
            Location
          </a>
        </li>
        <li>
          <a href="#" id="ok">
            About
          </a>
        </li>
        <li>
          <a href="#" id="ok">
            Contact
          </a>
        </li>
      </ul>
      <button>Login</button>
    </nav>
  );
};

export default Navigation;
