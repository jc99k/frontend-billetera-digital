// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SignUp from "./pages/SignUp.tsx";
import NumericLogin from "./pages/NumericLogin.tsx";
// import Login from "./pages/Login.tsx";
import Dashboard from "./pages/Dashboard.tsx";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 p-6">
        <nav className="flex justify-between bg-white p-4 rounded-xl shadow-md mb-6">
          <Link to="/" className="font-bold text-xl text-blue-600">💳 Mi Billetera Digital</Link>
          <div className="flex gap-4">
            <Link to="/signup" className="text-gray-700 hover:text-blue-600">Registro</Link>
            <Link to="/numericsignup" className="text-gray-700 hover:text-blue-600">Iniciar Sesión</Link>
            {/* <Link to="/login" className="text-gray-700 hover:text-blue-600">Iniciar Sesión</Link> */}
          </div>
        </nav>
        <Routes>
          {/* <Route path="/" element={<NumericLogin />} /> */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/signup" element={<SignUp />} />
          {/* <Route path="/dashboard" element={<Dashboard />} /> */}
        </Routes>
      </div>
    </Router>
  );
}
