/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ConsultationModal } from './components/ConsultationModal';

import { Home } from './pages/Home';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetail } from './pages/ServiceDetail';
import { PackagesPage } from './pages/PackagesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { ContactPage } from './pages/ContactPage';
import { AuthPage } from './pages/AuthPage';
import { AccountDashboard } from './pages/AccountDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  const handleOpenConsultation = () => setConsultationModalOpen(true);
  const handleCloseConsultation = () => setConsultationModalOpen(false);

  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0E1438]">
          {/* Top Utility Bar */}
          <TopBar />

          {/* Sticky Navbar */}
          <Navbar onOpenConsultation={handleOpenConsultation} />

          {/* Main Content Router */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home onOpenConsultation={handleOpenConsultation} />} />
              <Route path="/services" element={<ServicesPage onOpenConsultation={handleOpenConsultation} />} />
              <Route path="/services/:slug" element={<ServiceDetail onOpenConsultation={handleOpenConsultation} />} />
              <Route path="/packages" element={<PackagesPage onOpenConsultation={handleOpenConsultation} />} />
              <Route path="/portfolio" element={<PortfolioPage onOpenConsultation={handleOpenConsultation} />} />
              <Route path="/about" element={<AboutPage onOpenConsultation={handleOpenConsultation} />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostDetail />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/account" element={<AccountDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer onOpenConsultation={handleOpenConsultation} />

          {/* Floating WhatsApp Button */}
          <FloatingWhatsApp />

          {/* Global Quick Consultation Modal */}
          <ConsultationModal 
            isOpen={consultationModalOpen} 
            onClose={handleCloseConsultation} 
          />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
