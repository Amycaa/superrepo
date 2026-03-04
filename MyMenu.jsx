import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHome, FaSearch } from "react-icons/fa";

export default function MyMenu() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim().length < 3) return;
    navigate(`/search/${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <nav style={styles.nav}>
        <button
          style={styles.homeBtn}
          onClick={() => navigate("/")}
          title="Főoldal"
          aria-label="Főoldal"
        >
          <FaHome size={22} color="#fff" />
        </button>

        <div style={styles.searchWrapper}>
          <input
            style={styles.input}
            type="text"
            placeholder="Keresés (min. 3 karakter)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            aria-label="Keresés"
          />
          <button
            style={styles.searchBtn}
            onClick={handleSearch}
            title="Keresés indítása"
            aria-label="Keresés indítása"
          >
            <FaSearch size={15} color="#fff" />
          </button>
        </div>
      </nav>

      <style>{`
        @media (max-width: 480px) {
          .menu-search-input {
            font-size: 13px !important;
            padding: 7px 10px !important;
          }
        }
      `}</style>
    </>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0, left: 0, right: 0,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "10px 20px",
    background: "rgba(0,0,0,0.60)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    boxSizing: "border-box",
  },
  homeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "6px 8px",
    display: "flex",
    alignItems: "center",
    borderRadius: 8,
    flexShrink: 0,
    transition: "background 0.15s",
  },
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    flex: 1,
    maxWidth: 380,
    marginLeft: "auto",
  },
  input: {
    flex: 1,
    padding: "8px 14px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(255,255,255,0.15)",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    minWidth: 0,
  },
  searchBtn: {
    background: "#2563eb",
    border: "none",
    borderRadius: "8px",
    padding: "8px 13px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    transition: "background 0.15s",
  },
};