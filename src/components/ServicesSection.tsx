import React from 'react';
import { Route, GraduationCap, Megaphone, MessageSquare, Wrench, Globe } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const SERVICES: Service[] = [
  {
    title: 'Truck Dispatching',
    description: 'Professional dispatch services for semi trucks, flatbeds, reefers, dry vans, box trucks, and hotshots.',
    icon: Route,
  },
  {
    title: 'Dispatch Training',
    description: 'Learn load boards, rate negotiations, compliance, lane planning, and trucking operations.',
    icon: GraduationCap,
  },
  {
    title: 'Logistics Marketing',
    description: 'Website development, content creation, branding, and lead generation for logistics companies.',
    icon: Megaphone,
  },
  {
    title: 'Free Consultation',
    description: 'Guidance regarding authorities, compliance, drivers, truck buying/selling, and scaling fleets.',
    icon: MessageSquare,
  },
  {
    title: 'Industry Resources',
    description: 'ELD recommendations, fuel cards, mechanics, equipment guidance, and compliance support.',
    icon: Wrench,
  },
  {
    title: 'Nationwide Coverage',
    description: 'Regional and OTR freight management services across all 48 states.',
    icon: Globe,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 max-w-[1300px] mx-auto px-4 md:px-8">
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-poppins">
          Our Services
        </h2>
        <p className="text-[#AAAAAA] text-sm md:text-base max-w-2xl mx-auto font-poppins">
          Everything trucking companies need to scale operations and maximize profits.
        </p>
      </div>

      {/* Grid of Services Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, idx) => {
          const IconComponent = service.icon;
          return (
            <div
              key={idx}
              className="bg-[#0F0F0F] rounded-[25px] p-8 card-hover border border-white/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Custom Glowing Crimson Icon Container */}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center icon-container mb-6">
                  <IconComponent className="text-[#FF4D4D] w-7 h-7" />
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 font-poppins leading-tight">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-[#AAAAAA] text-sm md:text-base leading-relaxed font-poppins">
                  {service.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
