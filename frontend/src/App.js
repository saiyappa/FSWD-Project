import React from "react";
import RegisterForm from "./components/RegisterForm";
import Dashboard from "./components/Dashboard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminLogin from "./components/AdminLogin";

import "./App.css";
import "./index.css";
import "./styles/login.css";
import "./styles/footer.css";
import "./styles/header.css";
import "./styles/index.css";
import "./styles/RegisterForm.css";
import "./styles/Dashboard.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [view, setView] = React.useState("form");

  // If NOT logged in → show login page
  if (!isLoggedIn) {
    return <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
  }

  // After login → show main system
  return (
    <div className="video-wrapper">

      {/* Background Video */}
      <video autoPlay muted loop className="video-bg">
        <source src="/background.mp4" type="video/mp4" />
      </video>

      <div className="content-card">

        <Header />

        <div className="main-content">
          <h1 style={{ textAlign: "center" }}>
            PUC Registration System
          </h1>

          <nav>
            <button onClick={() => setView("form")}>Register</button>
            <button onClick={() => setView("dashboard")}>Dashboard</button>
            <button onClick={() => setIsLoggedIn(false)}>Logout</button>
          </nav>

          {view === "form" ? <RegisterForm /> : <Dashboard />}
        </div>

        <Footer />

      </div>
    </div>
  );
}

export default App;
