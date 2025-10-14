import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import InventarioAzucar from "./pages/InventarioAzucar.jsx";
import JuegoSiete from "./pages/JuegoSiete.jsx";
import GranjaHuevos from "./pages/GranjaHuevos.jsx";
import TiendaHoras from "./pages/TiendaHoras.jsx";
import DepositoPlazo from "./pages/DepositoPlazo.jsx";


export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventario-azucar" element={<InventarioAzucar />} />
          <Route path="/juego-siete" element={<JuegoSiete />} />
          <Route path="/granja-huevos" element={<GranjaHuevos />} />
          <Route path="/tienda-horas" element={<TiendaHoras />} />
          <Route path="/deposito-plazo" element={<DepositoPlazo />} /> 
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
