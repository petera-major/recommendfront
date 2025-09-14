import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import Recommender from "./Reccomender";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/watch" element={<Recommender />} />
      </Routes>
    </BrowserRouter>
  );
}