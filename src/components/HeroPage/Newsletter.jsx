
import React from "react";

const Newsletter = () => {
  const handleSubscribe = () => {
    window.open('https://tally.so/r/xXa4E9', '_blank');
  };

  return (
    <section style={{ padding: "0", boxSizing: "border-box" }}>
      <div style={styles.container}>

        <h2 style={styles.heading}>Subscribe to our Newsletter</h2>

        <p style={styles.description}>
          Stay updated with the latest in Cloud, DevOps, and Gen AI —{" "}
          <br className="hidden sm:block" />
          news, content, and job opportunities.
        </p>

        <div style={styles.tagsContainer}>
          {[
            { icon: "☁️", label: "Cloud" },
            { icon: "⚙️", label: "DevOps" },
            { icon: "🤖", label: "Gen AI" },
            { icon: "💼", label: "Jobs" },
          ].map(({ icon, label }) => (
            <span key={label} style={styles.tag}>
              <span>{icon}</span> {label}
            </span>
          ))}
        </div>

        <button
          style={styles.button}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.backgroundColor = "#1E3A8A";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.backgroundColor = "rgb(4,27,63)";
          }}
          onClick={handleSubscribe}
        >
          Join Our Community
        </button>

      </div>
    </section>
  );
};

const styles = {
  container: {
    backgroundColor: "#f5e1d7",
    border: "1px solid #FDDDD0",
    borderRadius: "0",
    padding: "clamp(28px, 5vw, 56px) clamp(20px, 5vw, 48px)",
    width: "100%",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    fontFamily: "'Inter', sans-serif",
  },
  heading: {
    color: "#06164F",
    fontSize: "clamp(26px, 4vw, 48px)",
    fontWeight: 700,
    margin: "0 0 14px 0",
    lineHeight: 1.15,
    fontFamily: "'Sora', sans-serif",
  },
  description: {
    color: "#6B7280",
    fontSize: "clamp(14px, 1.5vw, 17px)",
    maxWidth: "500px",
    lineHeight: 1.7,
    margin: "0 0 28px 0",
    fontFamily: "'Inter', sans-serif",
  },
  tagsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "28px",
  },
  tag: {
    backgroundColor: "rgba(224, 90, 43, 0.08)",
    color: "#993C1D",
    borderRadius: "9999px",
    padding: "8px 18px",
    fontSize: "clamp(13px, 1.4vw, 16px)",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontFamily: "'Inter', sans-serif",
  },
  button: {
    backgroundColor: "rgb(4,27,63)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "14px 44px",
    fontWeight: 700,
    letterSpacing: "0.06em",
    fontSize: "clamp(13px, 1.4vw, 16px)",
    cursor: "pointer",
    transition: "transform 0.2s ease, background-color 0.2s ease",
    fontFamily: "'Inter', sans-serif",
  },
};

export default Newsletter;