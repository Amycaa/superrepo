import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:3000";

export default function SearchResult() {
  const { searchedWord } = useParams();
  const [results, setResults] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    axios
      .get(`${API}/search/${encodeURIComponent(searchedWord)}`)
      .then((res) => { setResults(res.data); setLoaded(true); })
      .catch(() => setLoaded(true));
  }, [searchedWord]);

  return (
    <div style={styles.wrapper}>
      <div style={styles.hero} />
      <div style={styles.content}>
        <h1 style={styles.title}>Keresés: {searchedWord}</h1>
        {loaded && results.length === 0 && (
          <p style={styles.noResult}>Nincs találat a keresésre.</p>
        )}
        <div style={styles.grid}>
          {results.map((item, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.cardBody}>
                <h2 style={styles.cardTitle}>{item.party} – {item.streetName} ({item.city})</h2>
                <p style={styles.desc}>{item.description}</p>
                <p style={styles.coords}>{item.lat}, {item.long}</p>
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
  title: { fontSize: 28, fontWeight: 800, color: "#111", marginBottom: 20 },
  noResult: { textAlign: "center", color: "#666", fontSize: 16, padding: "40px 0" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 },
  card: { background: "#fff", borderRadius: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.1)" },
  cardBody: { padding: "16px" },
  cardTitle: { fontSize: 16, fontWeight: 700, color: "#111", margin: "0 0 8px" },
  desc: { fontSize: 13, color: "#555", margin: "0 0 8px" },
  coords: { fontSize: 12, color: "#888", margin: 0 },
};
```

---

**Fájlstruktúra:**
```
src/
  App.jsx
  components/
    MyMenu.jsx
  pages/
    Home.jsx
    Posters.jsx
    SearchResult.jsx