import { Routes, Route, Link } from "react-router-dom";
import home from "./components/home";
import  about from "./components/about";
import contact from "./components/contact";
 
export default function App() {
  return (
    <div>
    <nav>
    { /* Links for navigation */}
    <Link to="/">Home</Link> |{""}
    <Link to="/about">About</Link> |{""}
    <Link to="/contact">contact</Link>
    </nav>

    { /* Route definitions */}
    <Routes>
      <Route path="/" element={<home />} />
      <Route path="/about" element={<about />} />
      <Route path="/contact" element={<contact />} />
    </Routes>
    </div>
  );
}
