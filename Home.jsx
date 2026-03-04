import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:3000";

function formatDate(dateStr) {
  if (!dateStr) return "";
  // Handle formats: 1987-12-23 or 1987.12.23 or ISO
  const cleaned = dateStr.toString().replace(/\./g, "-");
  const d = new Date(cleaned);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString("hu-HU", { year: "numeric", month: "2-digit", day: "2-digit" });
}

export default function Home() {
  const [streets, setStreets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API}/streets`).then((res) => setStreets(res.data));
  }, []);

  return (
    <div style={styles.page}>
      {/* Fullscreen background */}
      <div style={styles.bgOverlay} />

      {/* Centered content panel */}
      <main style={styles.main}>
        <div style={styles.panel}>
          <h1 style={styles.title}>Utcák</h1>
          <div style={styles.grid}>
            {streets.map((street) => (
              <div
                key={`${street.lat}-${street.long}`}
                style={styles.card}
                onClick={() => navigate(`/streets/${street.lat}/${street.long}`)}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.18)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.10)";
                }}
              >
                {street.image && (
                  <img
                    src={`/${street.image}`}
                    alt={street.name}
                    style={styles.cardImg}
                  />
                )}
                <div style={styles.cardBody}>
                  <h2 style={styles.cardTitle}>{street.name}</h2>
                  <p style={styles.cardSub}>{street.city} • {street.zip}</p>
                  <p style={styles.cardCoords}>{street.lat}, {street.long}</p>
                  {street.date && (
                    <p style={styles.cardDate}>{formatDate(street.date)}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Responsive styles injected */}
      <style>{`
        @media (max-width: 700px) {
          .streets-grid {
            grid-template-columns: 1fr !important;
          }
          .content-panel {
            padding: 20px 10px !important;
            margin: 70px 8px 20px !important;
            border-radius: 10px !important;
          }
        }
        @media (min-width: 701px) and (max-width: 1100px) {
          .streets-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage: "url('/backgroundImage.webp')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    position: "relative",
  },
  bgOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.38)",
    zIndex: 0,
    pointerEvents: "none",
  },
  main: {
    position: "relative",
    zIndex: 1,
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 72,
    paddingBottom: 32,
    boxSizing: "border-box",
  },
  panel: {
    width: "100%",
    maxWidth: 1100,
    margin: "0 16px",
    background: "rgba(255,255,255,0.82)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    borderRadius: 12,
    padding: "32px 28px",
    boxSizing: "border-box",
  },
  title: {
    textAlign: "center",
    fontSize: "clamp(22px, 4vw, 36px)",
    fontWeight: 800,
    marginBottom: 28,
    color: "#111",
    letterSpacing: "-0.5px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
    cursor: "pointer",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
  },
  cardImg: {
    width: "100%",
    height: 150,
    objectFit: "cover",
    display: "block",
  },
  cardBody: { padding: "14px 16px" },
  cardTitle: { fontSize: 17, fontWeight: 700, margin: "0 0 5px", color: "#111" },
  cardSub: { fontSize: 14, color: "#555", margin: "0 0 3px" },
  cardCoords: { fontSize: 12, color: "#888", margin: "0 0 2px" },
  cardDate: { fontSize: 12, color: "#aaa", margin: 0 },
};