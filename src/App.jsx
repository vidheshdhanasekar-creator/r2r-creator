import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';

// Views
import DashboardView from './views/DashboardView';
import BookingsView from './views/BookingsView';
import PortfolioView from './views/PortfolioView';
import AvailabilityView from './views/AvailabilityView';
import EarningsView from './views/EarningsView';
import ReviewsView from './views/ReviewsView';
import NotificationsView from './views/NotificationsView';
import ProfileView from './views/ProfileView';
import SettingsView from './views/SettingsView';

function AppContent() {
  const [currentView, setView] = useState('dashboard');

  const renderViewContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView setView={setView} />;
      case 'bookings':
        return <BookingsView />;
      case 'portfolio':
        return <PortfolioView />;
      case 'availability':
        return <AvailabilityView />;
      case 'earnings':
        return <EarningsView />;
      case 'reviews':
        return <ReviewsView />;
      case 'notifications':
        return <NotificationsView />;
      case 'profile':
        return <ProfileView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView setView={setView} />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setView}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="w-full"
        >
          {renderViewContent()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
