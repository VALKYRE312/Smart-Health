import React from "react";
import "./../style.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const About = () => {
 const navigate = useNavigate();  // ✅ define it here


  return (
 <div
  className="bg-[#f8f9ff] text-gray-800"
  style={{
    backgroundImage: "url('/beige.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    backgroundColor: "#f8fafcb4",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    border: "3px solid",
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
              position: "relative", // ✅ ensure it's above background
    zIndex: 50, // ✅ force visibility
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

      {/* 🌟 WHY FEATURES SECTION */}
      <section className="py-16 text-center">

      

{/* 🌟 WHY FEATURES SECTION */}
<section className="py-16 text-center text-white">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 px-6">
    
    {/* LEFT: Text with animation */}
    <motion.div
      className="md:w-1/2 text-left"
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Why Smart Health?
      </h2>
      <p className="text-gray-600 leading-relaxed">
        Smart Health bridges the gap between technology and community well-being.
        In areas where healthcare access is limited, it enables early detection,
        rapid response, and data-driven decision-making. By integrating AI, IoT,
        and real-time analytics, Smart Health transforms traditional healthcare
        into a proactive system — one that prevents outbreaks instead of just
        reacting to them. It empowers local health workers, connects communities,
        and ensures that vital information reaches the right people at the right time.
      </p>
    </motion.div>

    {/* RIGHT: Animated Flow Diagram */}
    <motion.div
      className="md:w-1/2 flex justify-center items-center gap-6 flex-wrap text-sm text-gray-600"
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {["Data Collected", "Detection", "Alerts", "Prevention"].map((step, i) => (
        <React.Fragment key={i}>
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              delay: i * 0.3 + 0.5,
              duration: 0.6,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
          >
            <motion.div
              className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-semibold text-lg shadow-md"
              animate={{
                boxShadow: [
                  "0 0 0px rgba(99,102,241,0)",
                  "0 0 15px rgba(99,102,241,0.8)",
                  "0 0 0px rgba(99,102,241,0)"
                ],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
                delay: i * 0.5,
              }}
            >
              {i + 1}
            </motion.div>
            <p className="mt-2 font-medium">{step}</p>
          </motion.div>

          {i !== 3 && (
            <motion.span
              className="text-indigo-300 text-xl font-semibold"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{
                delay: i * 0.4 + 0.5,
                duration: 0.4,
              }}
              viewport={{ once: true }}
            >
              ➜
            </motion.span>
          )}
        </React.Fragment>
      ))}
    </motion.div>
  </div>
</section>

        {/* FEATURE CARDS */}
        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
          <FeatureCard
            title="Mobile Data Collection"
            desc="Allows field workers to collect and upload water & health data directly via mobile."
            icon="📱"
          />
          <FeatureCard
            title="AI Model Analysis"
            desc="Uses AI models to detect early patterns of water-borne diseases."
            icon="🤖"
          />
          <FeatureCard
            title="AI Based Outbreak Detection"
            desc="Predicts outbreak risks based on environmental data."
            icon="📊"
          />
          <FeatureCard
            title="IoT Water Monitoring"
            desc="Monitors sensors to collect real-time water quality data."
            icon="🛰"
          />
          <FeatureCard
            title="Multilingual Support"
            desc="Accessible across local regions and multiple languages."
            icon="💬"
          />
        </div>
      </section>

      {/* 📊 STATS SECTION */}
      <section
  className="py-16 text-center relative overflow-hidden text-white"
  style={{
    background: "linear-gradient(90deg, rgba(51, 51, 120, 0.7), rgba(60, 49, 96, 0.7))",
    backdropFilter: "blur(8px)",
  }}
>
        <div className="flex flex-wrap justify-center gap-10 max-w-5xl mx-auto relative z-10">
          <StatBox number="100+" label="Villages Connected" />
          <StatBox number="30%" label="Faster Outbreak Detection" />
          <StatBox number="30%" label="Faster Outbreak Containment" />
          <StatBox number="20+" label="Early Warnings Issued" />
        </div>

        {/* Faint Map Background (optional image in public folder) */}
        <img
          src="/map1.png"
          alt=""
          className="absolute opacity-100 right-0 top-0 w-full h-full object-cover"
        />
      </section>

      {/* 💡 HOW IT WORKS SECTION */}
      <section className="py-16 text-center">
        <h3 className="text-2xl font-semibold mb-10 text-gray-900">
          How It Works
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-10 max-w-6xl mx-auto">
          <img
            src="/group.png"
            alt="How it works illustration"
            className="max-w-md rounded-xl"
          />

          

          <div className="text-left max-w-lg">
            <h4 className="text-xl font-bold text-indigo-800 mb-4">
              Empower your community with Smart Health Monitoring
            </h4>
            <p className="text-gray-600 mb-6">
              Engage local communities to report waterborne disease risks, access the
              dashboard, and generate early alerts for preventive actions.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition">
                Login as Health Officer
              </button>
              <button className="border border-indigo-600 text-indigo-700 px-5 py-2 rounded-lg hover:bg-indigo-50 transition">
                Access Dashboard
              </button>
              <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition">
                Report a Case
              </button>
            </div>
          </div>

     


        </div>


      </section>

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

    </div>
  );
};

/* 🧩 COMPONENTS */
const FeatureCard = ({ title, desc, icon }) => (
  <div className="bg-white border border-indigo-100 hover:shadow-lg hover:-translate-y-1 transition rounded-xl p-6 w-64 text-left">
    <div className="text-4xl mb-3">{icon}</div>
    <h4 className="font-semibold text-lg text-indigo-800 mb-1">{title}</h4>
    <p className="text-gray-600 text-sm">{desc}</p>
  </div>
);

const StatBox = ({ number, label }) => (
  <div className="bg-white/10 px-8 py-6 rounded-2xl shadow-lg backdrop-blur-sm border border-white/20">
    <h2 className="text-4xl font-bold">{number}</h2>
    <p className="text-gray-200">{label}</p>
  </div>
);

export default About;