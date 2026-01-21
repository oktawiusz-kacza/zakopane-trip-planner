import React from 'react';
import { MapPin } from 'lucide-react';

export const Card = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-2xl shadow-sm p-6 border border-blue-100 ${className}`}>
    {children}
  </div>
);

export const Button = ({ onClick, children, active = false, primary = false, className = "" }: { onClick: () => void, children?: React.ReactNode, active?: boolean, primary?: boolean, className?: string }) => {
  // Base classes always applied
  const commonClasses = "px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 transform";
  
  // Variant specific classes
  const variantClasses = (primary || active)
    ? "bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700 scale-105"
    : "bg-white text-slate-600 border border-slate-200 hover:bg-blue-50 hover:border-blue-200";

  return (
    <button
      onClick={onClick}
      className={`${commonClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
};

export const SectionTitle = ({ children }: { children?: React.ReactNode }) => (
  <h2 className="text-2xl font-extrabold text-slate-900 mb-6 tracking-tight">{children}</h2>
);

export const MapPlaceholder = ({ locations }: { locations: { name: string }[] }) => {
  if (locations.length === 0) return null;

  const query = locations.map(l => l.name).join(' ');
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="mt-8 rounded-2xl overflow-hidden shadow-xl border border-blue-100 bg-white">
      <div className="bg-blue-50 p-4 border-b border-blue-100 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-blue-800 font-bold">
          <MapPin size={20} />
          <span>Mapa Dnia</span>
        </div>
        <span className="text-xs font-bold bg-white px-2.5 py-1 rounded-md text-blue-600 border border-blue-200">
          {locations.length} pkt
        </span>
      </div>
      
      <div className="w-full h-[400px] bg-slate-100 relative">
        <iframe 
          width="100%" 
          height="100%" 
          src={embedUrl}
          frameBorder="0" 
          scrolling="no" 
          marginHeight={0} 
          marginWidth={0}
          title="Mapa dnia"
          className="filter grayscale-[20%] hover:grayscale-0 transition-all duration-500"
        ></iframe>
        <div className="pointer-events-none absolute inset-0 shadow-inner"></div>
      </div>
      <div className="p-3 bg-white text-center">
         <a 
           href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
           target="_blank"
           rel="noreferrer"
           className="text-xs font-bold text-blue-500 hover:text-blue-700 uppercase tracking-wide"
         >
           Otwórz w aplikacji Google Maps
         </a>
      </div>
    </div>
  );
};