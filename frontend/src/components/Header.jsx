import React from "react";
import "../styles/header.css";

const Header = () => {
  return (
    <header className="header">
      <h1>PUC Registration Dashboard</h1>
      <nav>
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
      </nav>
    </header>
  );
};

export default Header;
