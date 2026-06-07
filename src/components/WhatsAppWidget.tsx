import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';

interface WhatsAppWidgetProps {
  settings: any;
}

export default function WhatsAppWidget({ settings }: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!settings || !settings.whatsapp_number) return null;

  const phone = settings.whatsapp_number.replace(/\+/g, '').replace(/\s+/g, '').trim();
  const text = encodeURIComponent(settings.whatsapp_message || 'Hi, I want to learn more about your services');
  const whatsappUrl = `https://wa.me/${phone}?text=${text}`;
  const avatar = settings.whatsapp_avatar_url || 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80';

  return (
    <div className="fixed bottom-6 right-6 z-50 font-poppins text-white">
      {/* WhatsApp Window popup */}
      {isOpen && (
        <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl w-[320px] shadow-2xl overflow-hidden mb-4 transition-all duration-300">
          {/* Header */}
          <div className="bg-[#D50000] p-4 flex items-center gap-3">
            <div className="relative">
              <img
                src={avatar}
                alt="Support Avatar"
                className="w-10 h-10 rounded-full object-cover border border-white/20"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-[#D50000]"></span>
            </div>
            <div>
              <h4 className="font-bold text-sm">HM Truckers Dispatch</h4>
              <p className="text-xs text-white/80">Typically replies instantly</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="ml-auto text-white/80 hover:text-white text-lg font-bold"
            >
              ×
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#0a0a0a]">
            <div className="bg-white/5 rounded-xl p-3 text-sm text-white/90 leading-relaxed">
              Hello! How can we help you with dispatching, training, or trucking logistics today?
            </div>
          </div>

          {/* Action */}
          <div className="p-4 bg-[#0a0a0a] border-t border-white/5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Start Chat
            </a>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#25D366] hover:bg-[#20ba59] text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center cursor-pointer"
        aria-label="Contact us on WhatsApp"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
}
