import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopNavbar } from './components/common/TopNavbar';
import { Sidebar } from './components/common/Sidebar';
import { FacilityDetailModal } from './components/common/FacilityDetailModal';
import { ReportModal } from './components/common/ReportModal';

// Pages
import { Dashboard } from './pages/Dashboard';
import { AccessibilityMap } from './pages/AccessibilityMap';
import { AreaAnalysis } from './pages/AreaAnalysis';
import { HealthcareFacilities } from './pages/HealthcareFacilities';
import { ReportsInsights } from './pages/ReportsInsights';
import { AboutProject } from './pages/AboutProject';
import { FacilityPlanning } from './pages/FacilityPlanning';

const AppContent = () => {
  const { currentTab } = useApp();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderActivePage = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'map':
        return <AccessibilityMap />;
      case 'planning':
        return <FacilityPlanning />;
      case 'analysis':
        return <AreaAnalysis />;
      case 'facilities':
        return <HealthcareFacilities />;
      case 'reports':
        return <ReportsInsights />;
      case 'about':
        return <AboutProject />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-tealhealth-200 selection:text-tealhealth-900">
      
      {/* Sticky Top Navigation */}
      <TopNavbar onMobileMenuToggle={() => setMobileSidebarOpen(true)} />

      {/* Main Body with Sidebar + Content */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        <Sidebar 
          mobileOpen={mobileSidebarOpen} 
          onMobileClose={() => setMobileSidebarOpen(false)} 
        />

        {/* Dynamic Page Content Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {renderActivePage()}
        </main>
      </div>

      {/* Global Interactive Modals */}
      <FacilityDetailModal />
      <ReportModal />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
