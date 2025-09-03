import { Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./pages/header/Header";
import NoMach from "./pages/noMach/NoMach";
import Dashboard from "./pages/dashboard/Dashboard"; // ✅ make sure this exists
import PostUser from "./pages/employee/PostUser";

function App() {
  return (
    <>
      <Header />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/post" element={<PostUser />} />
          <Route path="*" element={<NoMach />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
