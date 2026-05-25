import React, { useState } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Overview } from '../components/dashboard/Overview';
import { Pipeline } from '../components/dashboard/Pipeline';
import { Customers } from '../components/dashboard/Customers';
import { Notifications } from '../components/dashboard/Notifications';

export const CRM: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'pipeline':
        return <Pipeline />;
      case 'customers':
        return <Customers />;
      case 'notifications':
        return <Notifications />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-navy-dark text-slate-100 flex overflow-hidden relative">
      
      {/* Sidebar navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      {/* Main content wrapper */}
      <main className="flex-1 min-h-screen overflow-y-auto lg:ml-64 p-4 sm:p-6 lg:p-8 xl:p-10 pt-20 lg:pt-8 transition-all duration-300">
        
        {/* Decorative background grid overlays */}
        <div className="absolute inset-0 bg-grid-overlay opacity-30 pointer-events-none -z-10"></div>
        <div className="absolute inset-0 bg-cyber-grid opacity-40 pointer-events-none -z-10"></div>
        
        {/* Colorful glowing ambient orbs */}
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-brand-blue/10 glow-orb -z-10"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-brand-blue-indigo/10 glow-orb -z-10"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full bg-brand-blue-electric/5 glow-orb -z-10"></div>

        {/* Tab content panel - Full-width spacing */}
        <div className="w-full max-w-[1680px] mx-auto relative z-10">
          {renderContent()}
        </div>

      </main>

    </div>
  );
};
export default CRM;
