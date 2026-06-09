import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TruckTypesSection from './components/TruckTypesSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import WhatsAppWidget from './components/WhatsAppWidget';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    // Listen to history popstate (if any navigations happen)
    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    // Fetch global HM Truckers settings
    async function loadSettings() {
      const { data, error } = await supabase
        .from('hm_truckers_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();

      if (data) {
        setSettings(data);
      }
    }
    loadSettings();
  }, []);

  if (path === '/admin') {
    return <AdminDashboard supabase={supabase} />;
  }

  return (
    <div className="bg-[#050505] text-white min-h-screen selection:bg-[#D50000] selection:text-white">
      {/* 1. Header Navigation */}
      <Header settings={settings} />
      
      <main>
        {/* 2. Hero Presentation */}
        <HeroSection settings={settings} />
        
        {/* 3. Trucks Types Dispatch Section */}
        <TruckTypesSection />
        
        {/* 4. Core Services Section */}
        <ServicesSection />
        
        {/* 5. Client Testimonials Section */}
        <TestimonialsSection />
        
        {/* 6. Lead Submission Form Section */}
        <ContactSection />
      </main>
      
      {/* 7. Compliant Clean Footer */}
      <Footer settings={settings} />

      {/* Floating WhatsApp Widget */}
      <WhatsAppWidget settings={settings} />
    </div>
  );
}

