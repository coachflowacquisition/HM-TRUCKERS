import React from 'react';
import { Truck, Snowflake, Layers, Flame, Package, Milestone } from 'lucide-react';

interface TruckType {
  title: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const TRUCK_TYPES: TruckType[] = [
  {
    title: 'Dry Vans',
    icon: Truck,
  },
  {
    title: 'Reefers',
    icon: Snowflake,
  },
  {
    title: 'Flatbeds',
    icon: Layers,
  },
  {
    title: 'Hotshots',
    icon: Flame,
  },
  {
    title: 'Box Trucks',
    icon: Package,
  },
  {
    title: 'Step Decks',
    icon: Milestone,
  },
];

export default function TruckTypesSection() {
  return (
    <section className="py-20 max-w-[1300px] mx-auto px-4 md:px-8">
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-poppins">
          Trucks We Dispatch
        </h2>
        <p className="text-[#AAAAAA] text-sm md:text-base max-w-2xl mx-auto font-poppins">
          We cover regional and OTR freight operations all across the USA.
        </p>
      </div>

      {/* Grid of Truck Boxes */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {TRUCK_TYPES.map((truck, idx) => {
          const IconComponent = truck.icon;
          return (
            <div
              key={idx}
              className="bg-[#0F0F0F] rounded-2xl p-6 flex flex-col items-center justify-center gap-4 card-hover hover:bg-[#1A0000] group cursor-pointer border border-white/5"
            >
              {/* Glowing Crimson Icon Wrapper */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center icon-container transition-all duration-300">
                <IconComponent className="text-[#FF4D4D] w-6 h-6 transition-transform group-hover:scale-110" />
              </div>
              
              {/* Text Label */}
              <span className="text-sm md:text-base font-bold text-white group-hover:text-[#FF4D4D] transition-colors font-poppins text-center">
                {truck.title}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
