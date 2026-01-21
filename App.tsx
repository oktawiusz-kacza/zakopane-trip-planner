import React, { useState, useEffect, useRef } from 'react';
import { 
  Mountain, 
  Calendar, 
  Utensils, 
  Sparkles, 
  Download, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { PLAN_1, PLAN_2 } from './constants';
import { PlanData, Tab } from './types';
import { Card, SectionTitle, Button, MapPlaceholder } from './components/ui';

const App = () => {
  const [activePlanId, setActivePlanId] = useState<string>(PLAN_1.id);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.WELCOME);
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const pdfContentRef = useRef<HTMLDivElement>(null);

  const activePlan: PlanData = activePlanId === PLAN_1.id ? PLAN_1 : PLAN_2;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  }, [activeTab, activePlanId]);

  const handleDownload = () => {
    if (!pdfContentRef.current || isGeneratingPdf) return;
    
    setIsGeneratingPdf(true);
    const element = pdfContentRef.current;
    
    const opt = {
      margin: [10, 10, 10, 10], // top, left, bottom, right
      filename: 'Zakopane_Trip_Plan_Full.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true }, 
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    const html2pdf = (window as any).html2pdf;
    
    if (html2pdf) {
      // Small delay to ensure render
      setTimeout(() => {
        html2pdf().from(element).set(opt).save().then(() => {
          setIsGeneratingPdf(false);
        }).catch((err: any) => {
          console.error("PDF Generation failed", err);
          setIsGeneratingPdf(false);
          alert("Wystąpił błąd podczas generowania PDF. Spróbuj ponownie.");
        });
      }, 100);
    } else {
      alert("Biblioteka PDF nie została załadowana. Sprawdź połączenie z internetem.");
      setIsGeneratingPdf(false);
    }
  };

  const NavButton = ({ tab, icon: Icon, label }: { tab: Tab; icon: any; label: string }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex flex-col items-center justify-center w-full py-3 space-y-1.5 transition-colors ${
        activeTab === tab 
          ? 'text-blue-600' 
          : 'text-slate-400 hover:text-slate-600'
      }`}
    >
      <Icon size={24} strokeWidth={activeTab === tab ? 2.5 : 2} className={activeTab === tab ? 'drop-shadow-sm' : ''} />
      <span className={`text-[10px] font-bold uppercase tracking-wider ${activeTab === tab ? 'text-blue-800' : ''}`}>{label}</span>
    </button>
  );

  const MobileHeader = () => (
    <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-blue-100 px-4 py-3 flex items-center justify-between md:hidden shadow-sm">
      <div className="flex items-center space-x-2 text-blue-900 font-extrabold">
        <Mountain className="text-blue-600 fill-blue-600" size={20} />
        <span className="truncate max-w-[200px] text-sm">{activePlan.name}</span>
      </div>
      <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
        {isMobileMenuOpen ? <X /> : <Menu />}
      </button>
    </div>
  );

  const PlanSelector = () => (
    <div className={`
      md:flex justify-center space-x-4 mb-8
      ${isMobileMenuOpen ? 'block absolute top-[60px] left-0 right-0 bg-white p-4 border-b border-blue-100 shadow-xl z-40 animate-in slide-in-from-top-2' : 'hidden md:flex'}
    `}>
      <div className="bg-slate-100 p-1.5 rounded-xl inline-flex flex-col md:flex-row w-full md:w-auto shadow-inner">
        <button
          onClick={() => setActivePlanId(PLAN_1.id)}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
            activePlanId === PLAN_1.id
              ? 'bg-white text-blue-700 shadow-sm ring-1 ring-black/5'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {PLAN_1.shortName}
        </button>
        <button
          onClick={() => setActivePlanId(PLAN_2.id)}
          className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
            activePlanId === PLAN_2.id
              ? 'bg-white text-blue-700 shadow-sm ring-1 ring-black/5'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {PLAN_2.shortName}
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case Tab.WELCOME:
        return (
          <div className="animate-in fade-in duration-500 max-w-2xl mx-auto">
            <div className="relative h-72 md:h-80 rounded-3xl overflow-hidden mb-8 shadow-2xl shadow-blue-900/20 group">
               <img 
                 src={activePlan.welcome.imageUrl} 
                 className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                 alt="Tatry"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent flex items-end p-8">
                 <h1 className="text-3xl md:text-5xl font-extrabold text-white shadow-sm leading-tight tracking-tight">
                   {activePlan.welcome.title}
                 </h1>
               </div>
            </div>
            
            <div className="prose prose-blue prose-lg max-w-none">
              {activePlan.welcome.description}
            </div>
            
            {activePlan.welcome.bullets && (
              <div className="mt-8">
                {activePlan.welcome.bullets}
              </div>
            )}
            
            <div className="mt-12 flex justify-center">
              <Button 
                onClick={() => setActiveTab(Tab.ITINERARY)} 
                primary
                className="px-10 py-4 text-lg flex items-center rounded-2xl"
              >
                Zobacz Plan <ChevronRight className="ml-2" />
              </Button>
            </div>
          </div>
        );

      case Tab.ITINERARY:
        const currentDay = activePlan.days[activeDayIndex];
        return (
          <div className="animate-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
            <SectionTitle>Plan Dnia</SectionTitle>
            
            {/* Day Switcher - UPDATED: using grid for 2 days to fit mobile screen */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {activePlan.days.map((day, index) => (
                <button
                  key={index}
                  onClick={() => setActiveDayIndex(index)}
                  className={`px-3 py-4 rounded-2xl border-2 transition-all text-left group ${
                    index === activeDayIndex
                      ? 'border-blue-500 bg-blue-50/50 shadow-md'
                      : 'border-transparent bg-white shadow-sm hover:border-blue-100'
                  }`}
                >
                  <span className={`text-[10px] block mb-1 uppercase tracking-wider font-extrabold ${
                    index === activeDayIndex ? 'text-blue-600' : 'text-slate-400'
                  }`}>
                    {day.date}
                  </span>
                  <span className={`block font-bold truncate text-sm leading-tight ${
                     index === activeDayIndex ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-800'
                  }`}>
                    {day.title}
                  </span>
                </button>
              ))}
            </div>

            <Card className="mb-8">
              <div className="mb-6 pb-4 border-b border-slate-100 flex justify-between items-end">
                <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight leading-none">{currentDay.title}</h3>
                <span className="text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-full text-sm hidden md:inline-block">{currentDay.date}</span>
              </div>
              <div>
                {currentDay.activities}
              </div>
            </Card>

            <MapPlaceholder locations={currentDay.locations} />
          </div>
        );

      case Tab.FOOD:
        return (
          <div className="animate-in fade-in duration-500 max-w-2xl mx-auto">
            <SectionTitle>{activePlan.food.title}</SectionTitle>
            <Card>
              {activePlan.food.content}
            </Card>
          </div>
        );

      case Tab.SECRETS:
        return (
          <div className="animate-in fade-in duration-500 max-w-2xl mx-auto">
            <SectionTitle>{activePlan.secrets.title}</SectionTitle>
            <div className="prose prose-blue max-w-none">
                {activePlan.secrets.content}
            </div>
          </div>
        );
        
      case Tab.DOWNLOAD:
        return (
          <div className="animate-in fade-in duration-500 max-w-md mx-auto text-center py-10">
            <div className="bg-white p-10 rounded-3xl shadow-xl shadow-blue-100/50 border border-blue-50">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <Download size={48} className="text-blue-600" />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-3">Pobierz Plan</h2>
              <p className="text-slate-500 mb-10 leading-relaxed">
                Pobierz pełną wersję planu (Wersja 1 i 2) w formacie PDF, aby mieć go zawsze pod ręką (offline).
              </p>
              <Button 
                onClick={handleDownload}
                primary
                className={`w-full py-4 text-lg justify-center shadow-lg shadow-blue-300 ${isGeneratingPdf ? 'opacity-70 cursor-wait' : ''}`}
              >
                {isGeneratingPdf ? (
                   <span className="flex items-center">
                     <span className="animate-spin mr-2 h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                     Generowanie...
                   </span>
                ) : (
                   'Generuj PDF'
                )}
              </Button>
            </div>
          </div>
        )

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 pb-28 md:pb-0 font-sans selection:bg-blue-100 selection:text-blue-900">
      <MobileHeader />
      
      <main className="container mx-auto px-4 pt-6 md:pt-12">
        <PlanSelector />
        {renderContent()}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-blue-100 pb-safe z-50 md:hidden shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
        <div className="flex justify-around items-center px-2 pt-1">
          <NavButton tab={Tab.WELCOME} icon={Mountain} label="Start" />
          <NavButton tab={Tab.ITINERARY} icon={Calendar} label="Plan" />
          <NavButton tab={Tab.FOOD} icon={Utensils} label="Jedzenie" />
          <NavButton tab={Tab.SECRETS} icon={Sparkles} label="Sekrety" />
          <NavButton tab={Tab.DOWNLOAD} icon={Download} label="PDF" />
        </div>
      </div>

      {/* Desktop Tabs (Visible only on md+) */}
      <div className="hidden md:flex fixed top-0 right-0 h-full w-24 flex-col items-center py-8 bg-white border-l border-slate-100 z-40 shadow-[-5px_0_30px_-10px_rgba(0,0,0,0.03)]">
          <div className="space-y-6 mt-16 w-full px-2">
            <NavButton tab={Tab.WELCOME} icon={Mountain} label="Start" />
            <NavButton tab={Tab.ITINERARY} icon={Calendar} label="Plan" />
            <NavButton tab={Tab.FOOD} icon={Utensils} label="Food" />
            <NavButton tab={Tab.SECRETS} icon={Sparkles} label="Sekrety" />
            <div className="border-t w-10 mx-auto pt-4 border-slate-100"></div>
            <NavButton tab={Tab.DOWNLOAD} icon={Download} label="PDF" />
          </div>
      </div>

      {/* Hidden Container for PDF Generation - UPDATED to be visible to html2canvas but hidden from view */}
      <div 
        ref={pdfContentRef} 
        style={{ 
          position: 'absolute', 
          top: '-10000px', 
          left: 0,
          width: '794px', // A4 width at 96 DPI
          backgroundColor: 'white',
          padding: '40px',
          color: '#0f172a' // slate-900
        }}
      >
        <div className="text-center mb-10 pb-10 border-b-2 border-slate-100">
          <h1 className="text-5xl font-extrabold text-blue-900 mb-4">Zakopane Trip Planner</h1>
          <p className="text-xl text-slate-500">Kompletny przewodnik: Wersja 1 i Wersja 2</p>
          <p className="text-sm text-slate-400 mt-2">Wygenerowano: {new Date().toLocaleDateString('pl-PL')}</p>
        </div>

        {[PLAN_1, PLAN_2].map((plan, index) => (
          <div key={plan.id} className="mb-12">
            {index > 0 && <div className="html2pdf__page-break" style={{ height: '40px' }}></div>}
            
            <div className="bg-blue-600 text-white p-8 rounded-xl mb-8 -mx-4 shadow-sm">
               <h2 className="text-4xl font-extrabold mb-2">{plan.name}</h2>
               <p className="text-blue-100 text-xl">{plan.welcome.title}</p>
            </div>

            <div className="mb-10">
              <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-blue-100 pb-2 uppercase tracking-wide">Wstęp</h3>
              <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed">
                 {plan.welcome.description}
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-blue-100 pb-2 uppercase tracking-wide">Plan Dnia</h3>
              {plan.days.map((day, i) => (
                 <div key={i} className="mb-8 break-inside-avoid">
                    <h4 className="text-lg font-bold text-blue-700 mb-2 flex items-center">
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-2">{day.date}</span>
                      {day.title}
                    </h4>
                    <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                       {day.activities}
                    </div>
                 </div>
              ))}
            </div>

            <div className="mb-10 break-inside-avoid">
               <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-blue-100 pb-2 uppercase tracking-wide">{plan.food.title}</h3>
               <div className="prose prose-sm max-w-none">
                  {plan.food.content}
               </div>
            </div>

            <div className="break-inside-avoid">
               <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-blue-100 pb-2 uppercase tracking-wide">{plan.secrets.title}</h3>
               <div className="prose prose-sm max-w-none">
                  {plan.secrets.content}
               </div>
            </div>
            
            {index === 0 && <div style={{ pageBreakAfter: 'always' }}></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;