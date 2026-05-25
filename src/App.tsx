import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cat as CatIcon, 
  Coffee, 
  Calendar, 
  Heart, 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Facebook, 
  ShieldAlert, 
  Sparkles, 
  BookOpen,
  HelpCircle,
  Gift,
  CheckCircle2,
  Map,
  Smile,
  Users,
  X
} from 'lucide-react';

import { MenuItem } from './types';
import { CatGallery } from './components/CatGallery';
import { CafeMenu } from './components/CafeMenu';
import { BookingSection } from './components/BookingSection';
import { EventsSection } from './components/EventsSection';
import { FAQS } from './data';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    fill="currentColor"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.62 4.17 1.25 1.43 3.07 2.29 4.97 2.44v3.91c-1.72-.15-3.37-.82-4.71-1.92-.12.44-.2.89-.2 1.34V16.5c-.05 1.59-.61 3.12-1.59 4.38-1.52 1.95-3.88 3.12-6.38 3.12-2.52 0-4.88-1.17-6.4-3.12-1.35-1.74-2.03-3.95-1.91-6.17.15-2.82 1.95-5.32 4.54-6.34 1.42-.56 2.96-.69 4.46-.38v4.06c-.82-.23-1.7-.19-2.5.12-1.37.53-2.32 1.83-2.44 3.3-.12 1.48.56 2.94 1.74 3.84 1.09.83 2.5 1.13 3.83.78 1.4-.37 2.47-1.57 2.62-3.01.07-.63.05-1.27.05-1.9V0h.01z" />
  </svg>
);

const THEME_STYLES = {
  terracotta: {
    '--color-brand-cream-light': '#FFFDF9',
    '--color-brand-cream-warm': '#F7F3E9',
    '--color-brand-peach': '#FAD7A0',
    '--color-brand-terracotta': '#E67E22',
    '--color-brand-brown-dark': '#1C160F',
    '--color-brand-brown-cozy': '#423321',
    '--color-brand-sage': '#5D6D7E',
    '--color-brand-gold': '#F39C12',
  },
  sage: {
    '--color-brand-cream-light': '#F8F9F8',
    '--color-brand-cream-warm': '#ECEFEB',
    '--color-brand-peach': '#A9DFBF',
    '--color-brand-terracotta': '#2E4053',
    '--color-brand-brown-dark': '#111612',
    '--color-brand-brown-cozy': '#273746',
    '--color-brand-sage': '#52BE80',
    '--color-brand-gold': '#D4AC0D',
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'cats' | 'booking' | 'menu' | 'events' | 'story' | 'faq'>('booking');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<'terracotta' | 'sage'>('terracotta');
  const [activeAcuityUrl, setActiveAcuityUrl] = useState<string | null>(null);

  // Scroll back to the top of the viewport when changing active tab
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const currentThemeStyle = THEME_STYLES[selectedTheme];

  return (
    <div 
      style={currentThemeStyle as React.CSSProperties} 
      className="min-h-screen bg-brand-cream-light text-brand-brown-dark font-sans selection:bg-brand-peach/30 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Sticky Header Wrapper holding both Top Bar and Nav */}
      <div className="sticky top-0 z-50 shadow-sm w-full">
        {/* Top Bar with coordinates and Hours update - Compact & Cozy */}
        <div className="bg-brand-brown-cozy text-brand-cream-light py-1.5 px-4 text-[10px] sm:text-xs font-mono flex items-center justify-between gap-2 border-b border-brand-brown-dark/25">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-brand-peach shrink-0" />
            <span className="truncate">918 White Horse Pike, Oaklyn, NJ</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="opacity-95">🕒 9 AM – 9 PM</span>
            <span className="hidden md:inline-flex bg-[#E67E22] text-white font-bold px-2.5 py-0.5 rounded-full items-center gap-1 text-[9px]">
              🐾 Homeward Bound Partner
            </span>
          </div>
        </div>

        {/* Cozy Center-Aligned Navigation Bar - High Priority */}
        <nav className="bg-brand-cream-warm border-b border-gray-200/50 py-2 px-4 backdrop-blur-md bg-opacity-95 overflow-hidden">
          <div className="max-w-7xl mx-auto relative flex items-center justify-center min-h-[44px]">
            <div className="hidden sm:flex absolute left-0 top-0 bottom-0 items-center shrink-0">
              <img 
                src="src/assets/logo.png" 
                alt="Logo" 
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200"; }}
                className="w-12 h-12 object-contain select-none"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="w-full sm:w-auto flex justify-center z-10">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row lg:flex-nowrap items-center justify-center gap-1 p-0.5 sm:p-1 bg-white/75 border border-[#E67E22]/15 rounded-xl sm:rounded-2xl shadow-3xs w-full">
                {/* Tab 1: Booking & Passes */}
                <button
                  onClick={() => setActiveTab('booking')}
                  className={`px-3 py-1.5 rounded-lg sm:rounded-xl transition-all duration-300 font-serif text-sm font-bold flex items-center justify-center cursor-pointer whitespace-nowrap ${
                    activeTab === 'booking'
                      ? 'bg-[#E67E22] text-white shadow-sm scale-[1.01]'
                      : 'text-gray-700 hover:bg-[#E67E22]/5 hover:text-[#E67E22]'
                  }`}
                >
                  <span>Visits & Passes</span>
                </button>

                {/* Tab 2: Meet the Cats */}
                <button
                  onClick={() => setActiveTab('cats')}
                  className={`px-3 py-1.5 rounded-lg sm:rounded-xl transition-all duration-300 font-serif text-sm font-bold flex items-center justify-center cursor-pointer whitespace-nowrap ${
                    activeTab === 'cats'
                      ? 'bg-[#E67E22] text-white shadow-sm scale-[1.01]'
                      : 'text-gray-700 hover:bg-[#E67E22]/5 hover:text-[#E67E22]'
                  }`}
                >
                  <span>Learn More</span>
                </button>

                {/* Tab 3: Our Menu */}
                <button
                  onClick={() => setActiveTab('menu')}
                  className={`px-3 py-1.5 rounded-lg sm:rounded-xl transition-all duration-300 font-serif text-sm font-bold flex items-center justify-center cursor-pointer whitespace-nowrap ${
                    activeTab === 'menu'
                      ? 'bg-[#E67E22] text-white shadow-sm scale-[1.01]'
                      : 'text-gray-700 hover:bg-[#E67E22]/5 hover:text-[#E67E22]'
                  }`}
                >
                  <span>Our Menu</span>
                </button>

                {/* Tab 4: Special Events */}
                <button
                  onClick={() => setActiveTab('events')}
                  className={`px-3 py-1.5 rounded-lg sm:rounded-xl transition-all duration-300 font-serif text-sm font-bold flex items-center justify-center cursor-pointer whitespace-nowrap ${
                    activeTab === 'events'
                      ? 'bg-[#E67E22] text-white shadow-sm scale-[1.01]'
                      : 'text-gray-700 hover:bg-[#E67E22]/5 hover:text-[#E67E22]'
                  }`}
                >
                  <span>Special Events</span>
                </button>

                {/* Tab 5: Our Story */}
                <button
                  onClick={() => setActiveTab('story')}
                  className={`px-3 py-1.5 rounded-lg sm:rounded-xl transition-all duration-300 font-serif text-sm font-bold flex items-center justify-center cursor-pointer whitespace-nowrap ${
                    activeTab === 'story'
                      ? 'bg-[#E67E22] text-white shadow-sm scale-[1.01]'
                      : 'text-gray-700 hover:bg-[#E67E22]/5 hover:text-[#E67E22]'
                  }`}
                >
                  <span>Our Story</span>
                </button>

                {/* Tab 6: FAQ & Directions */}
                <button
                  onClick={() => setActiveTab('faq')}
                  className={`px-3 py-1.5 rounded-lg sm:rounded-xl transition-all duration-300 font-serif text-sm font-bold flex items-center justify-center cursor-pointer whitespace-nowrap ${
                    activeTab === 'faq'
                      ? 'bg-[#E67E22] text-white shadow-sm scale-[1.01]'
                      : 'text-gray-700 hover:bg-[#E67E22]/5 hover:text-[#E67E22]'
                  }`}
                >
                  <span>FAQs</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Cozy Hero Header - ONLY shown on the main page (booking tab) and styled richer & slightly darker for high readability */}
      {activeTab === 'booking' && (
        <header 
          className="relative py-6 px-4 sm:py-8 md:py-12 bg-[#F3E5D8] border-b border-gray-200/40 flex flex-col items-center overflow-hidden"
          style={{
            backgroundImage: `
              radial-gradient(circle at 10% 20%, rgba(230, 126, 34, 0.08) 0%, transparent 60%),
              radial-gradient(circle at 90% 80%, rgba(243, 156, 18, 0.08) 0%, transparent 60%),
              url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Ccircle cx='30' cy='40' r='14' fill='%23e67e22' fill-opacity='0.18'/%3E%3Ccircle cx='120' cy='75' r='18' fill='%232c1a10' fill-opacity='0.16'/%3E%3Ccircle cx='75' cy='140' r='12' fill='%23f39c12' fill-opacity='0.14'/%3E%3Ccircle cx='170' cy='30' r='8' fill='%23111111' fill-opacity='0.16'/%3E%3Ccircle cx='150' cy='170' r='11' fill='%23D35400' fill-opacity='0.15'/%3E%3Ccircle cx='15' cy='110' r='7' fill='%23e67e22' fill-opacity='0.14'/%3E%3Ccircle cx='90' cy='95' r='5' fill='%231a1a1a' fill-opacity='0.15'/%3E%3Ccircle cx='40' cy='180' r='16' fill='%23dfcbaf' fill-opacity='0.25'/%3E%3C/svg%3E")
            `,
            backgroundSize: '100% 100%, 100% 100%, 180px 180px',
            backgroundRepeat: 'no-repeat, no-repeat, repeat'
          }}
        >
          {/* Soft atmospheric blur overlay with cozy theme colors */}
          <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-orange-300/15 blur-3xl opacity-80" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-amber-200/15 blur-3xl opacity-80" />

          {/* Scattered cozy paw / cat vectors as subtle ornaments - Bigger, bolder, and more abundant */}
          <div className="absolute top-3 left-6 sm:left-12 opacity-50 text-orange-400 text-4xl select-none pointer-events-none">
            🐾
          </div>
          <div className="absolute top-8 left-1/4 opacity-40 text-amber-500 text-3xl select-none pointer-events-none">
            🐱
          </div>
          <div className="absolute top-4 right-6 sm:right-16 opacity-50 text-orange-400 text-5xl select-none pointer-events-none">
            🐾
          </div>
          <div className="absolute bottom-6 left-8 sm:left-16 opacity-50 text-orange-500 text-5xl select-none pointer-events-none">
            🐱
          </div>
          <div className="absolute bottom-4 right-6 sm:right-12 opacity-50 text-orange-400 text-4xl select-none pointer-events-none">
            🐾
          </div>
          <div className="absolute top-1/2 left-4 opacity-35 text-orange-400 text-3xl select-none pointer-events-none font-extrabold">
            🐾
          </div>
          <div className="absolute top-1/3 right-6 sm:right-1/4 opacity-45 text-amber-600 text-4xl select-none pointer-events-none">
            🐱
          </div>
          <div className="absolute bottom-1/4 right-4 opacity-35 text-orange-300 text-3xl select-none pointer-events-none">
            🐾
          </div>
          <div className="absolute top-12 right-1/3 opacity-30 text-orange-400 text-3xl select-none pointer-events-none">
            🐾
          </div>
          <div className="absolute bottom-12 left-1/3 opacity-30 text-amber-500 text-4xl select-none pointer-events-none">
            🐱
          </div>

          <div className="max-w-3xl w-full text-center space-y-4 relative z-10">
            
            <div className="flex flex-col items-center justify-center">
              <img 
                src="src/assets/logo.png" 
                alt="Calico Cat Cafe Logo" 
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600"; }}
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px] lg:w-[440px] lg:h-[440px] object-contain drop-shadow-md select-none mt-2 mb-2"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* High Readability Content Card */}
            <div className="bg-white/80 backdrop-blur-md border border-white/60 py-2 px-6 max-w-sm mx-auto rounded-full shadow-xs">
              <p className="text-gray-950 text-xs sm:text-sm md:text-base font-serif font-extrabold tracking-tight">
                South Jersey's First Cat Cafe
              </p>
            </div>

            {/* Social Links Row */}
            <div className="flex gap-2 justify-center pt-0.5">
              <a 
                href="https://instagram.com/calicocatcafenj" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-[#E67E22]/10 text-gray-700 hover:text-[#E67E22] border border-gray-200/60 shadow-3xs p-1.5 rounded-full transition flex items-center justify-center"
                title="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=61578005157205" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-[#E67E22]/10 text-gray-700 hover:text-[#E67E22] border border-gray-200/60 shadow-3xs p-1.5 rounded-full transition flex items-center justify-center"
                title="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://tiktok.com/@calicocatcafenj" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-[#E67E22]/10 text-gray-700 hover:text-[#E67E22] border border-gray-200/60 shadow-3xs p-1.5 rounded-full transition flex items-center justify-center"
                title="TikTok"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* CTA action trigger buttons - Icons removed, text-only as requested */}
            <div className="flex flex-wrap justify-center gap-2.5 pt-1">
              <button 
                onClick={() => {
                  setActiveAcuityUrl('https://app.acuityscheduling.com/schedule.php?owner=36746772&ref=booking_button');
                  showToast('Opening Scheduling Assistant...');
                }}
                className="bg-[#E67E22] hover:bg-[#D35400] text-white font-serif font-bold text-xs sm:text-sm rounded-lg px-5 py-3 transition shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer select-none"
              >
                Book Your Visit
              </button>
              <button 
                onClick={() => setActiveTab('cats')}
                className="bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-200/60 font-serif font-bold text-xs sm:text-sm rounded-lg px-5 py-3 transition flex items-center justify-center cursor-pointer shadow-xs"
              >
                Learn More
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Container Render Slot */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'cats' && (
            <motion.div
              key="cats"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <CatGallery />
            </motion.div>
          )}

          {activeTab === 'booking' && (
            <motion.div
              key="booking"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <BookingSection onLaunchAcuity={(url) => setActiveAcuityUrl(url)} />
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <CafeMenu />
            </motion.div>
          )}

          {activeTab === 'events' && (
            <motion.div
              key="events"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <EventsSection onLaunchAcuity={(url) => setActiveAcuityUrl(url)} />
            </motion.div>
          )}

          {activeTab === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-12 text-left max-w-3xl mx-auto"
            >
              <div className="space-y-2 text-center max-w-xl mx-auto">
                <span className="bg-[#E67E22]/10 text-[#E67E22] font-mono text-xs font-extrabold px-3 py-1 rounded-full border border-[#E67E22]/20 uppercase">
                  South Jersey Roots
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-none mt-2">
                  Our Story
                </h2>
                <p className="text-gray-500 text-sm font-semibold mt-2 leading-relaxed">
                  The dream, the journey, and the amazing South Jersey community behind the scenes.
                </p>
              </div>

              {/* Owner Team Photo Area */}
              <div className="flex flex-col items-center justify-center my-6">
                <div className="relative w-full max-w-xl bg-white border-8 border-white rounded-2xl overflow-hidden shadow-md flex flex-col">
                  <div className="aspect-16/10 bg-gray-50 overflow-hidden relative">
                    <img
                      src="src/assets/owners.jpg"
                      alt="Benjamin Hudes and Dora Govorko - Founders of Calico Cat Cafe"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1200";
                      }}
                    />
                  </div>
                  <div className="p-4 text-center bg-white">
                    <p className="font-serif font-bold text-gray-800 text-sm md:text-base tracking-tight">Benjamin Hudes & Dora Govorko</p>
                    <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-0.5">Founders</p>
                  </div>
                </div>
              </div>

              {/* Founder Spotlight Card with user's exact requested copy */}
              <div className="bg-[#FFFDF9] border border-gray-100 rounded-3xl p-6 md:p-10 shadow-2xs space-y-6 md:space-y-8 font-serif text-sm sm:text-base md:text-lg text-gray-800 leading-relaxed font-light font-serif">
                <p>
                  The Calico Cat Cafe is the passion project of Benjamin Hudes and Dora Govorko, a couple from South Jersey on a mission to bring a unique and comforting space to the community. What began as a simple idea blossomed into a full-scale adventure fueled by a love for cats, a spirit of entrepreneurship, and an incredible wave of community support.
                </p>

                <p>
                  The inspiration for the cafe struck during a trip to Hawaii, where Ben and Dora first experienced the joy of a cat cafe. For Dora, a lifelong cat lover who grew up visiting pet stores just to be with them, the idea was a dream come true. For Ben, a recent convert to the cat fandom, the passion began when he moved in with Dora and her cat, Couscous. They later adopted their second cat, Chicken, together, solidifying their shared love for cats.
                </p>

                <p>
                  After graduating from Rowan University with a degree in entrepreneurship, Ben decided to take a leap of faith with Dora. They signed a lease on a space in Oaklyn, New Jersey, and with a shared motto of "we're just going to figure it out," they began the journey of building the cafe from the ground up.
                </p>

                <p>
                  They quickly found they weren't alone in their mission. What started as a solo DIY project transformed into a community effort, with over 100 volunteers offering their time and skills. Local artists have filled the walls and ceiling with vibrant, unique cat paintings, and construction workers have helped with tasks that Ben and Dora admit they could not have done alone. The cafe is not just being built by Ben and Dora; it's being built by the community.
                </p>

                <p>
                  The Calico Cat Cafe will be more than just a place to grab a coffee and a warm bowl of ramen. It will be a sanctuary where people can relax, study, and play games while surrounded by friendly cats. In partnership with the Homeward Bound animal shelter, all the cats in our lounge will be available for adoption, giving them a chance to find their forever homes.
                </p>

                <p>
                  Our cafe will be a place where visitors, especially children, can learn how to interact with cats and understand their unique personalities. We believe that a cat cafe can be an important educational space, teaching empathy and kindness toward animals.
                </p>

                <p className="font-medium text-gray-900 italic">
                  We're incredibly excited to welcome you to our cafe, built with love, community, and a lot of purrs. We hope you'll feel right at home with us and our cat friends.
                </p>
              </div>

              {/* Support Info Block */}
              <div className="bg-[#E67E22]/5 border border-[#E67E22]/15 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-left flex-1">
                  <h4 className="font-serif text-base md:text-lg font-bold text-gray-900">Community-Built Space</h4>
                  <p className="text-gray-750 text-xs md:text-sm font-semibold">
                    Built locally in Oaklyn, New Jersey by Ben, Dora, and our amazing volunteer family who helped bring this dream to life.
                  </p>
                  <div className="pt-2">
                    <a 
                      href="https://groupme.com/join_group/110678539/HUfxrlzQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#E67E22] text-white font-serif font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-orange-600 transition shadow-sm cursor-pointer"
                    >
                      <span>Join as a volunteer (must be 18+) &rarr;</span>
                    </a>
                    <span className="block mt-1 text-gray-650 text-[11px] font-bold">
                      Interested in volunteering? Go here to sign up. Must be 18 or older!
                    </span>
                  </div>
                </div>
                <div className="text-[#E67E22] font-serif font-black text-2xl tracking-tight shrink-0">
                  Volunteers Rock! 🐾
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-12 max-w-3xl mx-auto"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="bg-gray-100 text-gray-700 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase">
                  Visitor FAQs
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-none mt-1">
                  Frequently Asked Questions
                </h2>
                <p className="text-gray-700 text-xs md:text-sm font-medium leading-relaxed">
                  Everything you need to know about allergy safety, admissions, and visit policies.
                </p>
              </div>

              {/* Accordion Faq items grouped by Category */}
              <div className="space-y-10 text-left">
                {['Our Separate Spaces', 'Cafe & Cat Lounge Access', 'Reservations & Pricing', 'The Cats', 'Cafe & Lounge Rules'].map((categoryName) => {
                  const filteredFaqs = FAQS.filter(f => f.category === categoryName);
                  if (filteredFaqs.length === 0) return null;
                  return (
                    <div key={categoryName} className="space-y-4">
                      <h3 className="font-serif text-lg md:text-xl font-extrabold text-[#E67E22] border-b border-[#E67E22]/15 pb-2 ml-1">
                        {categoryName}
                      </h3>
                      <div className="grid grid-cols-1 gap-4">
                        {filteredFaqs.map((faq, idx) => (
                          <div 
                            key={idx} 
                            className="bg-[#FFFDF9] border border-gray-100 rounded-2xl p-6 space-y-2.5 shadow-2xs hover:border-[#E67E22]/20 transition-colors duration-200"
                          >
                            <h4 className="font-serif text-sm md:text-base font-bold text-gray-900 flex items-start gap-2">
                              <span className="text-[#E67E22] font-mono font-bold shrink-0">Q:</span>
                              <span>{faq.q}</span>
                            </h4>
                            <p className="text-gray-700 text-xs md:text-sm leading-relaxed font-medium pl-5 border-l border-[#E67E22]/20 whitespace-pre-line">
                              {faq.a}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Real Interactive Map Container Placeholders */}
              <div className="space-y-4">
                <div className="text-left">
                  <h4 className="font-serif text-lg font-bold text-gray-900">Visit Us in Oaklyn, New Jersey</h4>
                  <p className="text-gray-700 text-xs md:text-sm font-medium">
                    Located along the vibrant White Horse Pike. Street parking is fully accessible.
                  </p>
                </div>

                <div 
                  id="live-map-container" 
                  className="bg-white border-2 border-gray-100 rounded-3xl p-3 shadow-md overflow-hidden relative group"
                >
                  {/* Google maps live responsive Map Frame */}
                  <div className="w-full h-80 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 relative">
                    <iframe 
                      title="Calico Cat Cafe Live Location Map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060.038234832537!2d-75.0818312!3d39.9070498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6c8ed8e7a0dfd%3A0xe53bc934b17b6a18!2s918%20White%20Horse%20Pike%2C%20Oaklyn%2C%20NJ%2008107!5e0!3m2!1sen!2sus!4v1716500000000!5m2!1sen!2sus" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={true} 
                      loading="lazy" 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0"
                    />
                  </div>
                  
                  <div className="p-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-50 mt-2">
                    <div className="space-y-1">
                      <span className="font-mono text-xs font-bold text-[#E67E22] uppercase tracking-wider block">Parking Notice</span>
                      <p className="text-gray-700 text-xs md:text-sm font-semibold max-w-xl">
                        Free parking is available on the street directly in front of the cafe and along the side of the building. Please do <strong>not</strong> park in the private lot behind the building.
                      </p>
                    </div>
                    <a 
                      href="https://maps.google.com/?q=Calico+Cat+Cafe,+Oaklyn,+NJ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 bg-gray-900 text-white font-serif font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-black transition cursor-pointer select-none"
                    >
                      Open Directions ➔
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer bar */}
      <footer className="bg-brand-brown-dark text-brand-cream-warm py-12 px-6 text-sm text-left relative overflow-hidden shrink-0 border-t border-brand-brown-cozy">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#E67E22]/15 flex items-center justify-center overflow-hidden border border-[#E67E22]/20">
                <img 
                  src="src/assets/logo.png" 
                  alt="Calico Cat Cafe Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => { 
                    e.currentTarget.style.display = 'none'; 
                  }} 
                />
              </div>
              <h4 className="font-serif text-[#FAF6F0] font-bold text-lg">Calico Cat Cafe</h4>
            </div>
            <p className="text-gray-400 font-serif text-xs md:text-sm font-semibold leading-relaxed max-w-xs">
              South Jersey's first cat cafe. Connecting New Jersey volunteers, artists, and adoptable cats since October 1st, 2025.
            </p>
            <div className="flex gap-4 items-center">
              <span className="sr-only">Social Links</span>
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="font-mono text-xs uppercase text-[#E67E22] tracking-wider font-bold">Lounge Contacts & Hours</h5>
            <ul className="space-y-1.5 text-xs text-gray-300 font-mono font-medium">
              <li>📍 918 White Horse Pike, Oaklyn, NJ 08107</li>
              <li>📞 Phone: <span className="font-semibold text-white">(856) 209-4972</span></li>
              <li>✉️ Email: <span className="font-semibold text-white">hello@calicocatcafe.com</span></li>
              <li className="pt-2 border-t border-gray-800 font-sans font-light text-gray-400">
                Daily: 9:00 AM – 9:00 PM<br />
                <span className="text-orange-300 font-mono text-xs font-semibold">Cat Lounge closes 2:00 PM – 3:00 PM daily</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-mono text-xs uppercase text-[#E67E22] tracking-wider font-bold">Visit Rules</h5>
            <p className="text-xs text-gray-300 leading-relaxed font-semibold">
              All guests must sanitize hands and remove shoes before entering the lounge (shoe covers are provided if guests prefer not to take shoes off). Any age is allowed; children 2 and under are free and do not require a ticket. Ages 13 and under must be accompanied by a supervising adult.
            </p>
            <p className="text-xs text-gray-400 font-semibold leading-relaxed">
              *The safety waiver is signed directly during checkout on our booking portal.
            </p>
          </div>

        </div>

        <div className="max-w-5xl mx-auto border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono font-semibold">
          <p>© {new Date().getFullYear()} Calico Cat Cafe. All rights reserved.</p>
          <div className="flex gap-4">
            <a 
              href="#live-map-container" 
              onClick={(e) => { 
                e.preventDefault(); 
                setActiveTab('faq'); 
                setTimeout(() => {
                  const el = document.getElementById('live-map-container');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 150);
              }} 
              className="hover:text-white transition cursor-pointer"
            >
              Parking Instructions
            </a>
            <a 
              href="#faq" 
              onClick={(e) => { 
                e.preventDefault(); 
                setActiveTab('faq'); 
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
              className="hover:text-white transition cursor-pointer"
            >
              Visit FAQs
            </a>
          </div>
        </div>
      </footer>

      {/* Slide-in custom toast notify alert */}
      <div className="fixed bottom-4 right-4 z-55">
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="bg-gray-950 text-[#FAF6F0] border border-gray-800 px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 max-w-sm text-xs font-semibold text-left"
            >
              <Sparkles className="w-4 h-4 text-[#F39C12] shrink-0 animate-pulse" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Embedded Acuity Scheduling Iframe Popup Overlay */}
      <AnimatePresence>
        {activeAcuityUrl && (
          <div className="fixed inset-0 z-[999] bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 select-none">
            {/* Click outside limits to avoid accidental closes but closing button is clearly available */}
            <div 
              className="absolute inset-0 cursor-default" 
              onClick={() => setActiveAcuityUrl(null)} 
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="bg-[#FFFDF9] rounded-3xl overflow-hidden shadow-2xl w-full max-w-5xl h-[85vh] sm:h-[90vh] flex flex-col relative border border-gray-200 z-55 cursor-default"
            >
              {/* Modal Banner Header */}
              <div className="bg-brand-cream-warm border-b border-gray-200 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between shadow-xs">
                <span className="font-serif font-black text-gray-900 text-sm sm:text-base tracking-tight select-none">
                  Calico Cat Cafe Booking
                </span>
                <button 
                  onClick={() => setActiveAcuityUrl(null)}
                  className="bg-gray-900 hover:bg-black text-white font-serif font-bold text-xs py-2 px-3 sm:px-4 rounded-xl transition flex items-center gap-1 hover:scale-[1.02] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close Window</span>
                </button>
              </div>

              {/* Portal Live Content View */}
              <div className="flex-1 w-full relative bg-white">
                <iframe 
                  src={activeAcuityUrl} 
                  title="Calico Cat Lounge Secure Reservation System" 
                  className="w-full h-full border-0 absolute inset-0 py-2" 
                  allow="payment"
                />
              </div>
              
              {/* Bottom reworded bar */}
              <div className="bg-[#FAF6F0] border-t border-gray-200 px-6 py-3.5 text-center text-xs font-serif text-gray-800 font-bold">
                Please complete your selection on the reservation calendar above.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
