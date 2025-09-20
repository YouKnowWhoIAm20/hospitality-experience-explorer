'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import Overview from '@/components/Overview';
import MatchSummary from '@/components/MatchSummary';
import SAPExperience from '@/components/SAPExperience';
import GranularDetails from '@/components/GranularDetails';
import AdditionalRequirements from '@/components/AdditionalRequirements';

export default function Home() {
  const [activeSection, setActiveSection] = useState('overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview />;
      case 'match-summary':
        return <MatchSummary />;
      case 'sap-experience':
        return <SAPExperience />;
      case 'granular-details':
        return <GranularDetails />;
      case 'additional-requirements':
        return <AdditionalRequirements />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}