import { Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'HM Truckers helped me increase my weekly gross and kept my truck moving consistently.',
    author: '— Michael R. | Dry Van Owner Operator',
  },
  {
    quote: 'Excellent communication and professional dispatchers. Great experience working with them.',
    author: '— James T. | New Authority Carrier',
  },
  {
    quote: 'Strong market knowledge and lane planning. Highly recommended for flatbed carriers.',
    author: '— Carlos M. | Fleet Owner',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-[#090909]">
      <div className="max-w-[1300px] mx-auto px-4 md:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-poppins">
            Client Testimonials
          </h2>
          <p className="text-[#AAAAAA] text-sm md:text-base max-w-2xl mx-auto font-poppins">
            Trusted by owner operators and fleets across the United States.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#0F0F0F] rounded-[25px] p-8 card-hover border border-white/5 flex flex-col justify-between min-h-[250px]"
            >
              <div>
                {/* 5 Red-Glowing Stars */}
                <div className="flex text-[#D50000] gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="#D50000" stroke="none" className="drop-shadow-[0_0_4px_rgba(213,0,0,0.5)]" />
                  ))}
                </div>
                
                {/* Quote Text */}
                <p className="text-[#AAAAAA] text-sm md:text-base leading-relaxed mb-8 font-poppins">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Attribution */}
              <div className="text-xs md:text-sm font-bold text-white tracking-wide font-poppins">
                {t.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
