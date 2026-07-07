import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import ScrollManager from "./components/ScrollManager";
import HomePage from "./pages/HomePage";
import ProjectDetail from "./pages/ProjectDetail";

function App() {
  return (
    <div className="min-h-screen bg-[#07090d] text-white antialiased">
      <CustomCursor />
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<ProjectDetail />} />
      </Routes>
    </div>
  );
}

export default App;
