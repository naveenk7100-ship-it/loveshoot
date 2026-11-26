import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WorkGrid from '../components/WorkGrid';
import Packages from '../components/Packages';
import FAQ from '../components/FAQ';
import BookingForm from '../components/BookingForm';
import Footer from '../components/Footer';

export default function LandingPage({ navigateTo }) {
  const [selectedService, setSelectedService] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('');

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  const handleSelectPackage = (packageName, packagePrice) => {
    setSelectedPackage(`${packageName} (${packagePrice})`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar currentRoute="home" navigateTo={navigateTo} />
      
      <main className="flex-1">
        <Hero onBookClick={scrollToContact} />
        <Services onSelectService={handleSelectService} />
        <WorkGrid />
        <Packages onSelectPackage={handleSelectPackage} />
        <FAQ />
        <BookingForm
          preselectedService={selectedService}
          preselectedPackage={selectedPackage}
          onNavigateDashboard={() => navigateTo('dashboard')}
        />
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
