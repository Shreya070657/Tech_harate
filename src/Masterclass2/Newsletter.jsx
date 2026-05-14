import React from "react";

const Newsletter = () => {
  const handleSubscribe = () => {
    window.open('https://tally.so/r/5BGPJd', '_blank');
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Subscribe to our Newsletter</h2>
      <p style={styles.description}>
        Stay updated with the latest in Cloud, DevOps, and Gen AI — news, content, and job opportunities.
      </p>

      <div style={styles.tagsContainer}>
        <span style={styles.tag}>☁️ Cloud</span>
        <span style={styles.tag}>⚙️ DevOps</span>
        <span style={styles.tag}>🤖 Gen AI</span>
        <span style={styles.tag}>💼 Jobs</span>
      </div>

      <button
        style={styles.button}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        onClick={handleSubscribe}
      >
        SUBSCRIBE NOW
      </button>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#FFF5F0',
    border: '1px solid #FDDDD0',
    borderRadius: '16px',
    padding: '2.5rem',
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  heading: {
    color: '#1B3A6B',
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '0 0 16px 0'
  },
  description: {
    color: '#6B7280',
    fontSize: '18px',
    maxWidth: '520px',
    lineHeight: '1.6',
    margin: '0 0 32px 0'
  },
  tagsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
    marginBottom: '32px'
  },
  tag: {
    backgroundColor: 'rgba(224, 90, 43, 0.08)',
    color: '#993C1D',
    borderRadius: '9999px',
    padding: '10px 20px',
    fontSize: '18px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  button: {
    backgroundColor: '#1a1a1a',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '16px 40px',
    fontWeight: '600',
    letterSpacing: '0.04em',
    fontSize: '18px',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  }
};

export default Newsletter;