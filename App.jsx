import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyMenu from "./Components/MyMenu";
import Home from "./Pages/Home";
import Posters from "./Pages/Posters";
import SearchResult from "./Pages/SearchResult";

export default function App() {
  return (
    <BrowserRouter>
      <MyMenu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/streets/:lat/:long" element={<Posters />} />
        <Route path="/search/:searchedWord" element={<SearchResult />} />
      </Routes>
    </BrowserRouter>
  );
}

//pnpm install react-router-dom axios react-icons
//npm install react-router-dom axios react-icons