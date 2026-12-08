import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import SmoothScrollProvider from './components/animations/SmoothScrollProvider';
import ScrollProgress from './components/animations/ScrollProgress';
import SplashScreen from './components/animations/SplashScreen';
import CustomCursor from './components/animations/CustomCursor';
import PageTransition from './components/animations/PageTransition';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import TourPackages from './pages/TourPackages';
import PackageDetails from './pages/PackageDetails';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Fleet from './pages/Fleet';
import VehicleDetails from './pages/VehicleDetails';
import Tariff from './pages/Tariff';
import Booking from './pages/Booking';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import CancellationPolicy from './pages/CancellationPolicy';
import NotFound from './pages/NotFound';

import AdminLogin from './admin/AdminLogin';
import AdminProtectedRoute from './admin/AdminProtectedRoute';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminTours from './admin/AdminTours';
import AdminFleets from './admin/AdminFleets';
import AdminDestinations from './admin/AdminDestinations';
import AdminSettings from './admin/AdminSettings';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const routes = (
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetails />} />
      <Route path="/tour-packages" element={<TourPackages />} />
      <Route path="/tour-packages/:slug" element={<PackageDetails />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destinations/:slug" element={<DestinationDetails />} />
      <Route path="/fleet" element={<Fleet />} />
      <Route path="/fleet/:slug" element={<VehicleDetails />} />
      <Route path="/tariff" element={<Tariff />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/testimonials" element={<Testimonials />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-and-conditions" element={<TermsConditions />} />
      <Route path="/cancellation-policy" element={<CancellationPolicy />} />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="tours" element={<AdminTours />} />
          <Route path="fleets" element={<AdminFleets />} />
          <Route path="destinations" element={<AdminDestinations />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );

  if (isAdmin) return routes;

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        {routes}
      </PageTransition>
    </AnimatePresence>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      {!isAdmin && <ScrollProgress />}
      {!isAdmin && <SplashScreen />}
      {!isAdmin && <CustomCursor />}
      <div className="min-h-screen flex flex-col pb-12 md:pb-0">
        {!isAdmin && <Header />}
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        {!isAdmin && <Footer />}
        {!isAdmin && <FloatingActions />}
      </div>
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <DataProvider>
          <SmoothScrollProvider>
            <BrowserRouter>
              <AppShell />
            </BrowserRouter>
          </SmoothScrollProvider>
        </DataProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}
