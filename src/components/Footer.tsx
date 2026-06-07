import { Instagram, Facebook, Linkedin, Youtube, Twitter } from 'lucide-react';

interface FooterProps {
  settings?: any;
}

export default function Footer({ settings }: FooterProps) {
  const socialItems = [
    { name: 'instagram', url: settings?.instagram_url, icon: Instagram },
    { name: 'facebook', url: settings?.facebook_url, icon: Facebook },
    { name: 'linkedin', url: settings?.linkedin_url, icon: Linkedin },
    { name: 'youtube', url: settings?.youtube_url, icon: Youtube },
    { name: 'twitter', url: settings?.twitter_url, icon: Twitter },
  ].filter(item => item.url && item.url.trim().length > 0);

  return (
    <footer className="bg-[#050505] w-full py-16 border-t border-white/5 flex flex-col items-center justify-center text-center px-6">
      <div className="text-2xl md:text-3xl font-black text-white text-center mb-2 tracking-tight font-poppins">
        HM TRUCKERS
      </div>
      <div className="text-[11px] md:text-xs text-[#AAAAAA] tracking-[0.25em] uppercase font-poppins mb-6">
        Dispatch • Consult • Train • Market
      </div>

      {socialItems.length > 0 && (
        <div className="flex items-center gap-4 mb-6">
          {socialItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#D50000] p-2 hover:bg-white/5 rounded-full transition-all cursor-pointer"
                aria-label={`Visit our ${item.name} page`}
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>
      )}

      <div className="text-xs text-white/30 font-poppins">
        © {new Date().getFullYear()} HM Truckers. All rights reserved.
      </div>
    </footer>
  );
}

