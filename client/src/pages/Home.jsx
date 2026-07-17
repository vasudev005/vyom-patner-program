import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PartnerGrid from '../components/PartnerGrid';
import BenefitsSection from '../components/BenefitsSection';
import MoatSection from '../components/MoatSection';
import TiersSection from '../components/TiersSection';
import DirectoryCTA from '../components/DirectoryCTA';
import FAQSection from '../components/FAQSection';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import ApplicationModal from '../components/ApplicationModal';
import PrototypeSwitcher from '../components/PrototypeSwitcher';
import PartnerApp from '../components/PartnerApp';
import AdminConsole from '../components/AdminConsole';

export default function Home() {
  const [viewMode, setViewMode] = useState('public');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleBecome = () => {
    setIsFormOpen(true);
  };

  const handleLogin = () => {
    setViewMode('partner');
  };

  const handleModeChange = (mode) => {
    setViewMode(mode);
  };

  return (
    <div>
      {/* Public Site */}
      {viewMode === 'public' && (
        <div>
          <Navbar onNavClick={() => {}} onBecome={handleBecome} onLogin={handleLogin} />
          <Hero onApply={handleBecome} onExplore={() => {
            const element = document.getElementById('tiers');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }} />
          <PartnerGrid />
          <BenefitsSection />
          <MoatSection />
          <TiersSection />
          <DirectoryCTA />
          <FAQSection />
          <FinalCTA onBecome={handleBecome} />
          <Footer />
          <PrototypeSwitcher currentMode={viewMode} onModeChange={handleModeChange} />
        </div>
      )}

      {/* Partner App */}
      {viewMode === 'partner' && (
        <div>
          <PartnerApp />
          <PrototypeSwitcher currentMode={viewMode} onModeChange={handleModeChange} />
        </div>
      )}

      {/* Admin Console */}
      {viewMode === 'admin' && (
        <div>
          <AdminConsole />
          <PrototypeSwitcher currentMode={viewMode} onModeChange={handleModeChange} />
        </div>
      )}

      {/* Application Modal */}
      <ApplicationModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}
