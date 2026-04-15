import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { LibraryPage } from './pages/LibraryPage';
import { DetailPage } from './pages/DetailPage';
import { AddMoviePage } from './pages/AddMoviePage';
import { AdminDashboard } from './pages/AdminDashboard';
import { LoginPage } from './pages/LoginPage';
import { Page } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);

  const handleNavigate = (page: Page, movieId?: string) => {
    setCurrentPage(page);
    if (movieId) {
      setSelectedMovieId(movieId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'library':
        return <LibraryPage onNavigate={handleNavigate} />;
      case 'detail':
        return selectedMovieId ? (
          <DetailPage movieId={selectedMovieId} onNavigate={handleNavigate} />
        ) : (
          <LibraryPage onNavigate={handleNavigate} />
        );
      case 'add':
        return <AddMoviePage onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminDashboard />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  // Hide Navbar and Footer on Admin and Login pages
  const showNavAndFooter = !['admin', 'login'].includes(currentPage);

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-primary-container selection:text-white">
      {showNavAndFooter && (
        <Navbar currentPage={currentPage} onPageChange={handleNavigate} />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage + (selectedMovieId || '')}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {showNavAndFooter && <Footer />}
    </div>
  );
}
