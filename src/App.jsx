import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Pengalaman from "./pages/experience";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pengalaman" element={<Pengalaman />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;