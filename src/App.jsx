import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Courses from "./pages/Courses";
import AboutUs from "./pages/AboutUs";
import PageNotFound from "./pages/404";
import ProductPages from "./pages/ProductPages";
import Producs from "./pages/Producs";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="courses" element={<Courses />} />
      <Route path="about-us" element={<AboutUs />} />
      <Route path="products" element={<ProductPages />} />
      <Route path="products/:id" element={<Producs />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
