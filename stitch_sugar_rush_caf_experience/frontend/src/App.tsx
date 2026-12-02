import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppProvider } from './context/AppContext';
import { AboutUsPage } from './pages/AboutUsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CustomerProfilePage } from './pages/CustomerProfilePage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LoginSignUpPage } from './pages/LoginSignUpPage';
import { OurMenuPage } from './pages/OurMenuPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ShoppingCartCheckoutPage } from './pages/ShoppingCartCheckoutPage';
import { TableReservationPage } from './pages/TableReservationPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route
            path="/menu"
            element={
              <Layout>
                <OurMenuPage />
              </Layout>
            }
          />
          <Route
            path="/product"
            element={
              <Layout>
                <ProductDetailsPage />
              </Layout>
            }
          />
          <Route
            path="/product/:id"
            element={
              <Layout>
                <ProductDetailsPage />
              </Layout>
            }
          />
          <Route
            path="/cart"
            element={
              <Layout>
                <ShoppingCartCheckoutPage />
              </Layout>
            }
          />
          <Route path="/checkout" element={<Navigate to="/cart" replace />} />
          <Route
            path="/reservation"
            element={
              <Layout>
                <TableReservationPage />
              </Layout>
            }
          />
          <Route path="/contact" element={<Navigate to="/reservation" replace />} />
          <Route
            path="/about"
            element={
              <Layout>
                <AboutUsPage />
              </Layout>
            }
          />
          <Route
            path="/gallery"
            element={
              <Layout>
                <GalleryPage />
              </Layout>
            }
          />
          <Route path="/login" element={<LoginSignUpPage />} />
          <Route path="/signup" element={<Navigate to="/login" replace />} />
          <Route
            path="/profile"
            element={
              <Layout>
                <CustomerProfilePage />
              </Layout>
            }
          />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
