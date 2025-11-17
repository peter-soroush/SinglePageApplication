import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Courses from "./pages/Courses";
import AboutUs from "./pages/AboutUs";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="courses" element={<Courses />} />
      <Route path="about-us" element={<AboutUs />} />
    </Routes>
  );
}

export default App;
