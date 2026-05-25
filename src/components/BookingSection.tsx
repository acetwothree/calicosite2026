import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Clock, 
  Flame, 
  Heart, 
  HelpCircle, 
  ShieldCheck, 
  Gift, 
  User, 
  Check, 
  Flame as TigerIcon, 
  Star,
  ExternalLink,
  X
} from 'lucide-react';
import { BOOKING_TICKETS, MONTHLY_PASSES } from '../data';

interface BookingSectionProps {
  bookingLayout?: 'cozy-card' | 'clean-list';
  onLaunchAcuity: (url: string) => void;
}

export function BookingSection({ 
  bookingLayout = 'cozy-card',
  onLaunchAcuity
}: BookingSectionProps) {

  const handleLaunchAcuity = (item: any) => {
    let acuityUrl = 'https://app.acuityscheduling.com/schedule.php?owner=36746772&ref=booking_button';

    if (item.id === 'half_hour') {
      acuityUrl = 'https://calicocatcafenj.as.me/?appointmentType=82668173';
    } else if (item.id === 'one_hour') {
      acuityUrl = 'https://calicocatcafenj.as.me/?appointmentType=82668408';
    } else if (item.id === 'kitten_pass') {
      acuityUrl = 'https://app.acuityscheduling.com/catalog.php?owner=36746772&action=addCart&clear=1&id=2038579';
    } else if (item.id === 'lion_pass') {
      acuityUrl = 'https://app.acuityscheduling.com/catalog.php?owner=36746772&action=addCart&clear=1&id=2038625';
    } else if (item.id === 'tiger_pass') {
      acuityUrl = 'https://app.acuityscheduling.com/catalog.php?owner=36746772&action=addCart&clear=1&id=2038627';
    } else if (item.id === 'gift_card') {
      acuityUrl = 'https://app.acuityscheduling.com/catalog.php?owner=36746772&action=addCart&clear=1&id=2109895';
    }
    
    // Delegate to parent to open
    onLaunchAcuity(acuityUrl);
  };

  return (
    <div className="space-y-12">

      {/* Standard Tickets Grid */}
      <div className="space-y-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-[#E67E22] font-mono font-black text-xs uppercase tracking-wider block">
            Lounge Entry Options
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">
            Cat Lounge Admission
          </h3>
          <p className="text-gray-800 text-sm font-semibold leading-relaxed">
            Choose between a cozy half hour or an immersive full hour playing with our rescue cats. Click your preferred visit length to select a time slot and complete your reservation on our Acuity scheduling system.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mt-4 mx-auto">
            <div className="bg-[#FAF6F0] border border-[#E67E22]/25 rounded-2xl p-5 text-left shadow-2xs">
              <span className="text-[#D35400] font-sans font-black text-sm uppercase tracking-wider block flex items-center gap-1.5">
                📌 Lounge Booking Notice
              </span>
              <p className="text-gray-800 text-xs md:text-sm font-semibold mt-1.5 leading-relaxed">
                Booking an appointment online is <strong>heavily recommended</strong>. Walk-ins are allowed if we have space, but entry is not guaranteed without pre-booking.
              </p>
            </div>
            <div className="bg-emerald-50/75 border border-emerald-500/25 rounded-2xl p-5 text-left shadow-2xs">
              <span className="text-emerald-800 font-sans font-black text-sm uppercase tracking-wider block flex items-center gap-1.5">
                🍜 Pre-purchase Bundle & Save!
              </span>
              <p className="text-gray-800 text-xs md:text-sm font-semibold mt-1.5 leading-relaxed">
                Look for <strong>bundle options</strong> when booking your visit! Pre-purchasing our drink and ramen bundle saves you money compared to buying them in person at the cafe.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {BOOKING_TICKETS.map((ticket) => (
            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              key={ticket.id}
              className="bg-[#FFFDF9] border border-gray-200 hover:border-[#E67E22]/50 rounded-2xl p-6 text-left flex flex-col justify-between transition-all shadow-sm group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <div className="space-y-1">
                    {ticket.tagline && (
                      <span className="bg-[#E67E22]/10 text-[#D35400] font-mono text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded border border-[#E67E22]/15">
                        {ticket.tagline}
                      </span>
                    )}
                    <h4 className="font-serif text-lg font-bold text-gray-900 mt-1">
                      {ticket.name}
                    </h4>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-2xl font-black text-[#E67E22]">
                      ${ticket.price.toFixed(2)}
                    </span>
                    <span className="block text-xs text-gray-700 font-mono font-bold uppercase mt-0.5">per person</span>
                  </div>
                </div>
                <p className="text-sm text-gray-800 leading-relaxed font-semibold">
                  {ticket.description}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-150 mt-6">
                <button
                  onClick={() => handleLaunchAcuity(ticket)}
                  className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white font-serif font-bold text-sm py-3.5 rounded-xl transition flex items-center justify-center shadow-sm hover:shadow group-hover:scale-[1.01] cursor-pointer select-none"
                >
                  <span>Book Lounge Visit</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Monthly Passes and Value Subscriptions */}
      <div className="space-y-6 pt-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-[#E67E22] font-mono font-black text-xs uppercase tracking-wider block">
            Frequent Visitor Options
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">
            Monthly Passes & Gift Cards
          </h3>
          <p className="text-gray-800 text-sm font-semibold leading-relaxed">
            Become a regular companion of our felines or gift the ultimate cozy calico experience to a loved one. Purchase below to book and link to our scheduling checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {MONTHLY_PASSES.map((pass) => {
            const isTiger = pass.id === 'tiger_pass';
            const isGift = pass.id === 'gift_card';
            return (
              <motion.div
                whileHover={{ y: -4 }}
                key={pass.id}
                className={`rounded-2xl p-6 text-left flex flex-col justify-between transition-all duration-300 border shadow-sm ${
                  isTiger 
                    ? 'bg-[#E67E22]/5 border-[#E67E22] relative overflow-hidden' 
                    : 'bg-[#FFFDF9] border-gray-200 hover:border-[#E67E22]/50'
                }`}
              >
                {isTiger && (
                  <div className="absolute top-0 right-0 bg-[#E67E22] text-white font-mono text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-bl-xl flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 fill-current text-yellow-300" /> Best Support
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className={`font-mono text-xs font-extrabold uppercase tracking-wider block ${
                      isTiger ? 'text-[#E67E22]' : 'text-[#3F2314]'
                    }`}>
                      {pass.tagline}
                    </span>
                    <h4 className="font-serif text-base font-bold text-gray-900 leading-tight">
                      {pass.name}
                    </h4>
                  </div>

                  <div className="py-2">
                    <span className="font-serif text-2xl font-black text-[#E67E22]">
                      ${pass.price.toFixed(2)}
                    </span>
                    <span className="text-xs text-gray-700 font-mono font-bold uppercase ml-1">
                      {isGift ? ' one-time' : '/month'}
                    </span>
                  </div>

                  <p className="text-gray-800 text-xs leading-relaxed font-semibold">
                    {pass.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-150 mt-6 overflow-hidden">
                  <button
                    onClick={() => handleLaunchAcuity(pass)}
                    className={`w-full font-serif font-bold text-xs py-3 rounded-xl transition flex items-center justify-center cursor-pointer select-none ${
                      isTiger 
                        ? 'bg-[#E67E22] hover:bg-[#D35400] text-white shadow-sm' 
                        : 'bg-gray-100 hover:bg-[#E67E22]/10 hover:text-[#E67E22] text-gray-750'
                    }`}
                  >
                    <span>{isGift ? 'Purchase Gift Card' : 'Buy Monthly Pass'}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
