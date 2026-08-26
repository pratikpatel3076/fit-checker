import React from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const isShopperPage = location.pathname === '/fit-assistant';

  // We show the sidebar on seller console pages, while giving full width to landing and shopper PDP
  const showSidebar = !isLandingPage && !isShopperPage;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {showSidebar && <Sidebar />}

        <main className={`flex-1 p-4 sm:p-6 lg:p-8 min-w-0 ${!showSidebar ? 'w-full' : ''}`}>
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
};
