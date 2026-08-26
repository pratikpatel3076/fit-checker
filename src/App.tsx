import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { UploadPage } from './pages/UploadPage';
import { ChartDetailsPage } from './pages/ChartDetailsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { FitAssistantPage } from './pages/FitAssistantPage';
import { SystemConsolePage } from './pages/SystemConsolePage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { SettingsPage } from './pages/SettingsPage';

export function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              {/* Landing / Overview */}
              <Route path="/" element={<LandingPage />} />

              {/* Seller Console Routes */}
              <Route path="/seller/upload" element={<UploadPage />} />
              <Route path="/seller/chart/:skuId" element={<ChartDetailsPage />} />
              <Route path="/seller/analytics" element={<AnalyticsPage />} />

              {/* Shopper Fit Assistant Experience */}
              <Route path="/fit-assistant" element={<FitAssistantPage />} />

              {/* Developer & Architecture Views */}
              <Route path="/system/console" element={<SystemConsolePage />} />
              <Route path="/architecture" element={<ArchitecturePage />} />
              <Route path="/settings" element={<SettingsPage />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
