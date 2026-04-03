import React from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Component() {
  const navigate = useNavigate();

  const chartData = [
    { name: "W1", Diarrhea: 80, Typhoid: 60, Cholera: 30 },
    { name: "W2", Diarrhea: 100, Typhoid: 70, Cholera: 50 },
    { name: "W3", Diarrhea: 90, Typhoid: 65, Cholera: 40 },
    { name: "W4", Diarrhea: 110, Typhoid: 75, Cholera: 55 },
    { name: "W5", Diarrhea: 105, Typhoid: 70, Cholera: 50 },
    { name: "W6", Diarrhea: 115, Typhoid: 80, Cholera: 60 },
    { name: "W7", Diarrhea: 120, Typhoid: 85, Cholera: 65 },
  ];

  return (
    <div
  style={{
    backgroundImage: "url('/header-banner.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed", // <-- FIXED!
    backgroundColor: "#f8fafcb4",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    display: "flex",
    flexDirection: "column",
    position: "relative",
  }}
    >
      {/* ✅ HEADER */}
      <header
        style={{
          backgroundColor: "#1e3a8a",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 2rem",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    <i className="ri-global-line" style={{ fontSize: "1.5rem" }}></i>
    <h2 style={{ fontWeight: "600" }}>Smart Health Surveillance</h2>
  </div>
  
  <div style={{ display: "flex", gap: "1.5rem" }}>
    <i className="ri-notification-3-line" style={{ fontSize: "1.5rem", cursor: "pointer" }}></i>
    <i className="ri-user-3-line" style={{ fontSize: "1.5rem", cursor: "pointer" }}></i>
  </div>

      </header>

      {/* ✅ MAIN CONTENT */}
      <main style={{ flex: 1 }}>

      {/* Hero Header Section */}
<section
  style={{
  
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff4a",
    borderRadius: "12px",
    margin: "2rem",
    padding: "2rem 3rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  }}
>
  <div style={{ maxWidth: "60%" }}>
    <h2 style={{ fontSize: "3.8rem", fontWeight: "900", color: "#0f0101ff" }}>
      Smart Health Surveillance
    </h2>
    <p style={{fontSize:"1.10rem" , fontWeight: "900", color: "#0a0101ff", marginTop: "0.5rem" }}>
      AI-powered platform to detect, monitor, and prevent water-borne disease
      outbreaks in vulnerable communities.
    </p>
    <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
      <button
        style={{
          backgroundColor: "#7c3aed",
          color: "#fff",
          border: "none",
          padding: "0.6rem 1.4rem",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        Get Started
      </button>

<Link to="/about">
  <button
    style={{
      backgroundColor: "#f3f4f6",
      color: "#1e3a8a",
      border: "1px solid #d1d5db",
      padding: "0.6rem 1.4rem",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
    }}
  >
    Learn More
  </button>
</Link>

    </div>
  </div>

  <img
    src="/group.png"
    alt="Smart Health Surveillance"
    style={{
      width: "40%",
      height: "30%",
      borderRadius: "12px",
      objectFit: "cover",
    }}
  />
</section>


        {/* Top 3 Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
            padding: "2rem",
            
          }}
        >
          {/* Disease Outbreak Risk */}
          <Card
            style={{ backgroundColor: "#fff0f1bb" }}
          >
            <h4>Disease Outbreak Risk</h4>
            <h1 style={{ color: "#ef4444" }}>76%</h1>
            <p>
              Increased risk in Dibrugarh district due to recent rainfall and
              reported symptoms.
            </p>
            <a href="#" style={linkStyle}>
              View detailed analysis →
            </a>
          </Card>

          {/* Recent Reports */}
          <Card
          style={{ backgroundColor: "#fff0f1bb" }}>
            <h4>Recent Reports</h4>
            <ul style={ulStyle}>
              <li>🚨 5 cases of diarrhea reported in Majuli</li>
              <li>💧 Water contamination detected in Dhemaji well</li>
              <li>🤒 3 cases of fever in Sonitpur district</li>
            </ul>
            <button style={primaryBtn}>View all reports</button>
          </Card>

          {/* Water Quality Monitoring */}
          <Card
          style={{ backgroundColor: "#fff0f1bb" }}>
            <h4>Water Quality Monitoring</h4>
            <div
              style={{
                height: "100px",
                background: "linear-gradient(180deg, #c7d2fe 0%, #fef3c7 100%)",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
            ></div>
            <p>
              <strong>Active Sensors:</strong> 24
            </p>
            <p>
              <strong>Need Attention:</strong> 3
            </p>
          </Card>
        </div>

        {/* Bottom Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.5rem",
            padding: "2rem",
          }}
        >
          {/* Quick Actions + Map */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Quick Actions */}
            <Card
            style={{ backgroundColor: "#fff0f1bb" }}>
            <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <h4>Quick Actions</h4>

  {/* Resources & Guidelines Dropdown */}
  <details
    style={{
      backgroundColor: "#f9fafb",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "0.5rem 1rem",
      width: "250px",
    }}
  >
    <summary
      style={{
        cursor: "pointer",
        fontWeight: "600",
        color: "#111827",
        listStyle: "none",
      }}
    >
      Resources & Guidelines ▾
    </summary>
    <div style={{ marginTop: "0.5rem" }}>
      <a
        href="#"
        style={{
          display: "block",
          color: "#7c3aed",
          textDecoration: "none",
          marginBottom: "0.3rem",
        }}
      >
        Water Testing Protocol
      </a>
      <a
        href="#"
        style={{
          display: "block",
          color: "#7c3aed",
          textDecoration: "none",
          marginBottom: "0.3rem",
        }}
      >
        Disease Identification Guide
      </a>
      <a
        href="#"
        style={{
          display: "block",
          color: "#7c3aed",
          textDecoration: "none",
        }}
      >
        Emergency Response Plan
      </a>
    </div>
  </details>
</div>


              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "1rem",
                  marginTop: "1rem",
                }}
              >
                <button style={quickBtn("indigo")}>🤖 IOT Sensor</button>
                <button style={quickBtn("amber")}>📢 Awarness</button>
                <button style={quickBtn("blue")}>📝 Mobile Data</button>
                <button style={quickBtn("green")}>🧪 Test Booking & Results</button>
              </div>
            </Card>

            {/* Regional Map */}
            <Card
            style={{ backgroundColor: "#fff0f1bb" }}>
              <h4>Regional Health Map</h4>
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=60"
                alt="Health Map"
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginTop: "1rem",
                }}
              />
            </Card>
          </div>

          {/* Disease Trends Chart */}
          <Card
          style={{ backgroundColor: "#fff0f1bb" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h4>Disease Trends (Last 30 Days)</h4>
              <select style={selectStyle}>
                  <option>All Districts</option>
                  <option>Dibrugarh</option>
                  <option>Majuli</option>
                  <option>Sonitpur</option>
                  <option>Dhemaji</option>
              </select>
            </div>
            <div style={{ width: "100%", height: "500px", marginTop: "1rem" }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="Diarrhea" fill="#6366f1" />
                  <Bar dataKey="Typhoid" fill="#1f2937" />
                  <Bar dataKey="Cholera" fill="#facc15" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </main>

      {/* ✅ FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "1rem",
          backgroundColor: "#1e3a8a",
          color: "#fff",
          fontSize: "0.9rem",
        }}
      >
       
        © 2025 Smart Health Surveillance Dashboard | Designed for Public Health Monitoring
      </footer>

      {/* ✅ Floating “Ask Assistant” Button */}
      <button
        onClick={() => navigate("/chatbot")}
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          backgroundColor: "#7c3aed",
          color: "#fff",
          border: "none",
          borderRadius: "50px",
          padding: "0.8rem 1.6rem",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "1rem",
        }}
      >
        💬 Ask Your AI Assistant
      </button>
    </div>
  );
}

/* ======= INLINE STYLES ======= */
const Card = ({ children, style, ...props }) => (
  <div
    {...props}
    style={{
      backgroundColor: "#fff",
      borderRadius: "12px",
      padding: "1.5rem",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      ...style, // ✅ allow custom styles to override defaults
    }}
  >
    {children}
  </div>
);


const quickBtn = (color) => {
  const bg = {
    indigo: "#eef2ff",
    amber: "#fef3c7",
    blue: "#e0f2fe",
    green: "#dcfce7",
  };
  const text = {
    indigo: "#4f46e5",
    amber: "#f59e0b",
    blue: "#0284c7",
    green: "#16a34a",
  };
  return {
    backgroundColor: bg[color],
    color: text[color],
    border: "none",
    borderRadius: "10px",
    padding: "1rem",
    fontWeight: "600",
    cursor: "pointer",
  };
};

const linkStyle = {
  color: "#3b82f6",
  textDecoration: "none",
  display: "inline-block",
  marginTop: "1rem",
};

const ulStyle = { listStyle: "none", paddingLeft: 0, color: "#4b5563" };
const primaryBtn = {
  marginTop: "1rem",
  border: "none",
  backgroundColor: "#3b82f6",
  color: "#fff",
  padding: "0.5rem 1rem",
  borderRadius: "8px",
  cursor: "pointer",
};
const selectStyle = {
  borderRadius: "6px",
  padding: "0.3rem 0.5rem",
  border: "1px solid #d1d5db",
};

