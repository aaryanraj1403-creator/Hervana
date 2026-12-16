import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductTransparencyPage } from './pages/ProductTransparencyPage';
import { CartPage } from './pages/CartPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { AssistantPage } from './pages/AssistantPage';
import { WomensHealthPage } from './pages/WomensHealthPage';
import { PregnancyCarePage } from './pages/PregnancyCarePage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { PartnershipsPage } from './pages/PartnershipsPage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';
import { GuidedDemoOverlay } from './components/GuidedDemoOverlay';

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#24352B]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductTransparencyPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/book-appointment" element={<BookAppointmentPage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/womens-health" element={<WomensHealthPage />} />
              <Route path="/pregnancy-care" element={<PregnancyCarePage />} />
              <Route path="/sustainability" element={<SustainabilityPage />} />
              <Route path="/partnerships" element={<PartnershipsPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/connect" element={<ConnectPage />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer />
          <GuidedDemoOverlay />
        </div>
      </HashRouter>
    </AppProvider>
  );
}

export default App;
