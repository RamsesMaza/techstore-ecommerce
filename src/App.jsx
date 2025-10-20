import { ToastContainer } from "react-toastify";
import { CarritoProvider } from "./context/CarritoContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Catalogo from "./pages/Catalogo";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import PagoIzipay from "./pages/PagoIzipay"; 
import PasarelaTarjeta from "./pages/PasarelaTarjeta";

export default function App() {
  return (
    <CarritoProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pago" element={<PaymentPage />} />
          <Route path="/pago-izipay" element={<PagoIzipay />} />
          <Route path="/pasarela-tarjeta" element={<PasarelaTarjeta/>} />
        </Routes>
        <Footer />
        <ToastContainer />
      </Router>
    </CarritoProvider>
  );
}
