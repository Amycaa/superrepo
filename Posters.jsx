import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:3000";

export default function Posters() {
  const { lat, long } = useParams();
  const [street, setStreet] = useState(null);
  const [posters, setPosters] = useState([]);

  useEffect(() => {
    axios.get(`${API}/streets/${lat}/${long}`).then((res) => {
      setStreet(res.data.street);
      setPosters(res.data.posters);
    });
  }, [lat, long]);

  return (
    <div style={styles.wrapper}>
      <div style={styles.hero} />
      <div style={styles.content}>
        {street && (
          <>
            <h1 style={styles.title}>{street.name}</h1>
            <p style={styles.sub}>{street.city} • {street.zip}</p>
          </>
        )}
        <h2 style={styles.sectionTitle}>Plakátok</h2>
        <div style={styles.grid}>
          {posters.map((poster) => (
            <div key={poster.id} style={styles.card}>
              {poster.image && (
                <img src={`/${poster.image}`} alt={poster.description} style={styles.cardImg} />
              )}
              <div style={styles.cardBody}>
                <p style={styles.party}>{poster.party}</p>
                <p style={styles.desc}>{poster.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { minHeight: "100vh", background: "#111", paddingTop: 60 },
  hero: { height: 260, backgroundImage: "url('/hero-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" },
  content: {
    maxWidth: 900, margin: "0 auto", padding: "32px 20px",
    background: "rgba(255,255,255,0.95)", borderRadius: "16px 16px 0 0",
    marginTop: -40, position: "relative",
  },
  title: { fontSize: 28, fontWeight: 800, color: "#111", margin: "0 0 4px" },
  sub: { color: "#666", marginBottom: 24 },
  sectionTitle: { fontSize: 24, fontWeight: 700, marginBottom: 20, color: "#111" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 },
  card: { background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" },
  cardImg: { width: "100%", height: 160, objectFit: "cover" },
  cardBody: { padding: "14px 16px" },
  party: { fontWeight: 700, fontSize: 15, color: "#111", margin: "0 0 6px" },
  desc: { fontSize: 13, color: "#555", margin: 0 },
};