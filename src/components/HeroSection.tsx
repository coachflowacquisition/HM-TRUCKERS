import React from 'react';

interface HeroSectionProps {
  settings?: any;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleScroll = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const defaultBg = "https://ekwydksbprxebgmhbmtj.supabase.co/storage/v1/object/public/assets/media/1780838230966-hero-image-for-hm-trucker.avif";
  const bgImage = isMobile 
    ? (settings?.hero_bg_mobile || settings?.hero_bg_desktop || defaultBg)
    : (settings?.hero_bg_desktop || defaultBg);

  const heroStyle = {
    backgroundImage: `linear-gradient(to right, rgba(5, 5, 5, 0.95) 0%, rgba(5, 5, 5, 0.45) 100%), url("${bgImage}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <section 
      id="home" 
      style={heroStyle}
      className="min-h-[750px] md:min-h-[819px] flex items-center relative overflow-hidden"
    >
      <div className="max-w-[1300px] mx-auto px-4 md:px-8 w-full py-16 md:py-24 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-block bg-[#D50000]/20 border border-[#D50000] text-white px-4 py-1.5 rounded-full text-[13px] md:text-sm font-semibold tracking-wider mb-6">
            Nationwide Dispatching Services
          </div>
          
          {/* Main Display Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.1] text-white tracking-tight font-poppins">
            America's Growth<br />Partner For<br />
            <span className="text-[#D50000] font-black">Trucking Companies</span>
          </h1>
          
          {/* Supportive Copy */}
          <p className="text-base sm:text-lg md:text-xl text-[#CCCCCC] mb-10 max-w-2xl font-normal leading-relaxed font-poppins">
            HM Truckers provides elite truck dispatching, dispatch training, trucking consultation, logistics marketing, and website development services for owner operators, fleets, brokerages, and logistics companies across the United States.
          </p>
          
          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              onClick={(e) => handleScroll('contact', e)}
              className="btn-primary px-6 md:px-8 py-3 md:py-4 rounded-lg text-sm md:text-base font-bold font-poppins text-center inline-block"
              aria-label="Get a free consultation for truck dispatching and logistics consulting services"
            >
              Get Free Consultation
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScroll('contact', e)}
              className="btn-secondary px-6 md:px-8 py-3 md:py-4 rounded-lg text-sm md:text-base font-bold font-poppins text-center inline-block"
              aria-label="Become a dispatch client to move loads nationwide"
            >
              Become A Dispatch Client
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
