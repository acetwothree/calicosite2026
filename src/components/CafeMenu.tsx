import React from 'react';
import { motion } from 'motion/react';
import { 
  Coffee, 
  Sparkles, 
  CheckCircle, 
  Info,
  TrendingUp,
  Flame,
  Star
} from 'lucide-react';
import { 
  SYRUP_OPTIONS, 
  BOBA_BASES, 
  BOBA_BUBBLES, 
  SODA_BASES, 
  SODA_CREAMERS, 
  SODA_TOPPINGS 
} from '../data';

export function CafeMenu() {
  return (
    <div className="space-y-12">
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 bg-[#E67E22]/10 text-[#E67E22] font-mono text-xs font-bold uppercase py-1 px-3.5 rounded-full border border-[#E67E22]/20 shadow-2xs">
          <Coffee className="w-3 h-3 text-[#E67E22]" /> Cozy Cafe Offerings
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-none">
          Our Menu
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed font-light">
          Enjoy our thoughtful, sweet, and comforting selection of beverages and savory snacks. All items are prepared and enjoyed in our cozy café zone, comfortably separated from the cat lounge by a clear viewing window.
        </p>
      </div>

      {/* Main Grid: Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        
        {/* Category 1: Fresh Brewed Classics */}
        <div className="bg-[#FFFDF9] border border-gray-150 rounded-3xl p-6 md:p-8 space-y-6 text-left shadow-xs">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-[#E67E22]/10 text-[#E67E22] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 leading-none">
                Fresh Brewed Classics
              </h3>
              <p className="text-xs text-gray-500 font-mono uppercase mt-1 tracking-wider font-bold">Traditional Coffee & Teas</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Item 1 */}
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-2">
                  <h4 className="font-serif font-bold text-base text-gray-900">Local Roasted Coffee</h4>
                  <span className="bg-[#E67E22]/10 text-[#E67E22] font-mono text-xs px-2 py-0.5 rounded font-bold">Hot</span>
                </div>
                <p className="text-gray-700 text-xs font-light leading-relaxed">
                  Rich, steaming, freshly ground local coffee blend. Add your choice of creamers or delicious whipped cream toppings!
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                  <span className="font-mono text-xs text-[#3F2314] font-black uppercase mr-1">Creamers:</span>
                  <span className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2 py-1 rounded-full">French Vanilla</span>
                  <span className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2 py-1 rounded-full">Sweet Cream</span>
                  <span className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2 py-1 rounded-full">Dairy Free Oatmilk French Vanilla</span>
                </div>
                <div className="pt-1.5 flex flex-wrap gap-1.5 items-center">
                  <span className="font-mono text-xs text-[#3F2314] font-black uppercase mr-1">Whipped Creams:</span>
                  <span className="bg-orange-50 border border-orange-200/50 text-[#D35400] text-xs font-bold px-2.5 py-1 rounded-full shadow-2xs">Regular Whipped Cream</span>
                  <span className="bg-orange-50 border border-orange-200/50 text-[#D35400] text-xs font-bold px-2.5 py-1 rounded-full shadow-2xs">Dairy Free Whipped Cream</span>
                </div>
              </div>
              <span className="font-mono text-sm font-black text-[#E67E22] shrink-0">$3.50</span>
            </div>

            {/* Item 2 */}
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-2">
                  <h4 className="font-serif font-bold text-base text-gray-900">Premium Iced Coffee</h4>
                  <span className="bg-blue-50 text-blue-600 font-mono text-xs px-2 py-0.5 rounded font-bold">Iced</span>
                </div>
                <p className="text-gray-700 text-xs font-light leading-relaxed">
                  Slow-chilled robust coffee poured over crushed ice. Customize it on request with sweet syrups, creamers, or premium whipped cream!
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                  <span className="font-mono text-xs text-[#3F2314] font-black uppercase mr-1">Creamers:</span>
                  <span className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2 py-1 rounded-full">French Vanilla</span>
                  <span className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2 py-1 rounded-full">Sweet Cream</span>
                  <span className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2 py-1 rounded-full">Dairy Free Oatmilk French Vanilla</span>
                </div>
                <div className="pt-1.5 flex flex-wrap gap-1.5 items-center">
                  <span className="font-mono text-xs text-[#3F2314] font-black uppercase mr-1">Whipped Creams:</span>
                  <span className="bg-orange-50 border border-orange-200/50 text-[#D35400] text-xs font-bold px-2.5 py-1 rounded-full shadow-2xs">Regular Whipped Cream</span>
                  <span className="bg-orange-50 border border-orange-200/50 text-[#D35400] text-xs font-bold px-2.5 py-1 rounded-full shadow-2xs">Dairy Free Whipped Cream</span>
                </div>
                <div className="pt-1.5 flex flex-wrap gap-1.5 items-center">
                  <span className="font-mono text-xs text-[#3F2314] font-black uppercase mr-1">Syrups:</span>
                  {SYRUP_OPTIONS.map((syrup) => (
                    <span key={syrup} className="bg-white border border-gray-200 text-gray-750 text-xs font-semibold px-2 py-1 rounded-full">
                      {syrup}
                    </span>
                  ))}
                </div>
              </div>
              <span className="font-mono text-sm font-black text-[#E67E22] shrink-0">$4.00</span>
            </div>

            {/* Item 3 */}
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-base text-gray-900">Premium Loose Leaf Teas</h4>
                <p className="text-gray-600 text-xs font-light leading-relaxed">
                  Warm soothing heat or cold over ice. High-grade loose organic tea leaves brewed in small batches daily.
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                  <span className="font-mono text-xs text-gray-500 font-black uppercase mr-1">Varieties:</span>
                  <span className="bg-white border border-gray-200 text-gray-750 text-xs font-medium px-2.5 py-1 rounded-full">Black Tea</span>
                  <span className="bg-white border border-gray-200 text-gray-750 text-xs font-medium px-2.5 py-1 rounded-full">Green Tea</span>
                  <span className="bg-white border border-gray-200 text-gray-750 text-xs font-medium px-2.5 py-1 rounded-full">Sweet Fruit Tea</span>
                </div>
              </div>
              <span className="font-mono text-sm font-black text-[#E67E22] shrink-0">$2.00</span>
            </div>
          </div>
        </div>

        {/* Category 2: Sparkling Popping Boba Refreshers */}
        <div className="bg-[#FFFDF9] border border-gray-150 rounded-3xl p-6 md:p-8 space-y-6 text-left shadow-xs flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 leading-none">
                  Sparkling Boba Refreshers
                </h3>
                <p className="text-xs text-gray-500 font-mono uppercase mt-1 tracking-wider font-bold">Fruity Popping Boba</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-2">
                  <p className="text-gray-750 text-sm font-semibold">
                    A colorful, crisp beverage sparkling with juicy texturized bubbles! Choose your custom combination when you order at the counter:
                  </p>
                  
                  {/* Boba customizations showcase */}
                  <div className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                      <span className="font-mono text-xs uppercase text-[#3F2314] font-black tracking-wider block">1. Pick Your Fruit Base</span>
                      <div className="flex flex-wrap gap-1.5">
                        {BOBA_BASES.map(base => (
                          <span key={base} className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2.5 py-1 rounded">
                            {base}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-mono text-xs uppercase text-[#3F2314] font-black tracking-wider block">2. Add Popping Bubble Flares</span>
                      <div className="flex flex-wrap gap-1.5">
                        {BOBA_BUBBLES.map(bubble => (
                          <span key={bubble} className="bg-orange-50 border border-orange-200/45 text-[#D35400] text-xs font-bold px-2.5 py-1 rounded">
                            {bubble}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-mono text-xs uppercase text-[#3F2314] font-black tracking-wider block">3. Optional Syrups</span>
                      <p className="text-gray-750 text-xs leading-relaxed font-semibold">
                        Pumps are fully optional: Vanilla, Caramel, Strawberry, Brown Sugar, or Mango sugar syrups can be added to your drink.
                      </p>
                    </div>
                  </div>
                </div>
                <span className="font-mono text-sm font-black text-[#E67E22] shrink-0">$5.00</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-50 text-orange-850 font-serif font-semibold text-xs italic flex items-center gap-1">
            🐾 "A customer favorite on warm sunny afternoons!"
          </div>
        </div>

        {/* Category 3: Build Your Own Dirty Soda */}
        <div className="bg-[#FFFDF9] border border-gray-150 rounded-3xl p-6 md:p-8 space-y-6 text-left shadow-xs md:col-span-2">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E67E22]/10 text-[#E67E22] flex items-center justify-center">
                <Star className="w-5 h-5 text-amber-500 fill-current" />
              </div>
              <div>
                <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 leading-none">
                  Build Your Own "Dirty Soda"
                </h3>
                <p className="text-xs text-gray-500 font-mono uppercase mt-1 tracking-wider font-bold">A Western Sweet specialty</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-black text-[#E67E22] bg-white border border-gray-100 px-3 py-1 rounded-xl">$4.00</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-2">
            
            {/* Step 1 */}
            <div className="space-y-2">
              <span className="font-mono text-xs font-black text-[#D35400] uppercase tracking-wider block">
                Step 1 · Cold Soda Base
              </span>
              <div className="flex flex-wrap md:flex-col gap-1.5 md:gap-1">
                {SODA_BASES.map(s => (
                  <span key={s} className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2.5 py-1.5 rounded md:block text-center md:text-left shadow-2xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-2">
              <span className="font-mono text-xs font-black text-[#D35400] uppercase tracking-wider block">
                Step 2 · Silky Creamer
              </span>
              <div className="flex flex-wrap md:flex-col gap-1.5 md:gap-1">
                {SODA_CREAMERS.map(creamer => (
                  <span key={creamer} className="bg-white border border-gray-200 text-gray-850 text-xs font-semibold px-2.5 py-1.5 rounded md:block text-center md:text-left capitalize shadow-2xs">
                    {creamer}
                  </span>
                ))}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-2">
              <span className="font-mono text-xs font-black text-[#D35400] uppercase tracking-wider block">
                Step 3 · Toppings Finish
              </span>
              <div className="flex flex-wrap md:flex-col gap-1.5 md:gap-1">
                {SODA_TOPPINGS.map(topping => (
                  <span key={topping} className="bg-orange-50/50 border border-orange-200/35 text-gray-900 text-xs font-bold px-2.5 py-1.5 rounded md:block text-center md:text-left shadow-2xs">
                    {topping}
                  </span>
                ))}
              </div>
            </div>

            {/* Description card */}
            <div className="bg-white border border-gray-220 rounded-2xl p-4 flex flex-col justify-between space-y-4 shadow-3xs">
              <div className="space-y-1 text-left">
                <span className="text-[#E67E22] font-mono text-xs font-bold uppercase bg-[#E67E22]/10 px-2 py-0.5 rounded border border-[#E67E22]/20">
                  How it works
                </span>
                <p className="text-gray-800 text-xs leading-relaxed font-semibold mt-1.5">
                  We fill up a cold, carbonated premium soda base of your choice, mix in a smooth velvety creamer shot, customize the sweetness to your liking, and finish with delicious dessert candy top layers!
                </p>
              </div>
              <div className="bg-[#FFFDF9] border border-orange-200/20 rounded-xl p-3 text-xs text-gray-700 font-bold leading-relaxed">
                *Ask staff to make it fully dairy-free with our plant-based vanilla creamer options & dairy-free whipped cream!
              </div>
            </div>

          </div>
        </div>

        {/* Category 4: Savory Snacks & Ramen */}
        <div className="bg-[#FFFDF9] border border-gray-150 rounded-3xl p-6 md:p-8 space-y-6 text-left shadow-xs md:col-span-2">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 leading-none">
                Cozy Snacking Station
              </h3>
              <p className="font-mono text-2xs text-gray-500 uppercase mt-1 tracking-wider font-bold">Savory Treat Corner & Ramen Bar</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-baseline gap-2">
                  <h4 className="font-serif font-black text-base md:text-lg text-gray-900">Instant Ramen Bowl</h4>
                  <span className="font-mono text-sm font-black text-[#E67E22] shrink-0">$7.00</span>
                </div>
                <p className="text-gray-750 text-xs font-semibold leading-relaxed mt-1.5">
                  Pick your favorite instant ramen brand at our counter. We will prepare, cook, and assemble a piping-hot bowl served directly to you!
                </p>
              </div>
              <div className="space-y-1.5 pt-2">
                <span className="font-mono text-xs text-[#E67E22] font-black uppercase tracking-wider block">Available Free Toppings:</span>
                <div className="flex flex-wrap gap-1.5">
                  {['Corn', 'Edamame', 'Fish Cakes', 'Soft Tofu', 'Cheese', 'Nori Seaweed', 'Green Onion', 'Baby Corn', 'Chili Oil'].map(t => (
                    <span key={t} className="bg-white border border-gray-150 text-gray-800 text-xs font-bold px-2.5 py-1 rounded-full shadow-3xs">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-gray-200 p-4 rounded-xl flex flex-col justify-between shadow-3xs">
              <div>
                <h5 className="font-mono text-xs uppercase text-[#E67E22] font-black tracking-wider">Sanitary Lounge Policy</h5>
                <p className="text-gray-800 text-xs leading-relaxed font-semibold mt-1.5">
                  To keep our adoptable rescue cats safe, all hot ramen eating, preparation, and customizable noodle bars must remain 100% inside our designated cafe lobby area.
                </p>
              </div>
              <p className="text-gray-500 text-xs font-mono font-bold uppercase mt-3 tracking-wide leading-tight">
                * ramen is restricted from the cat lounge room
              </p>
            </div>

            {/* Topping Menu Picture Slot */}
            <div className="lg:col-span-3 bg-white border border-gray-220 p-2 rounded-xl shadow-3xs">
              <div className="aspect-16/10 lg:aspect-square w-full rounded-lg overflow-hidden relative bg-gray-50 border border-gray-150 flex flex-col justify-center items-center group">
                <img 
                  src="src/assets/ramen_toppings.jpg" 
                  alt="Ramen Toppings Menu Board" 
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=600";
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-2 text-center">
                  <span className="text-white text-xs font-mono font-bold uppercase tracking-wider">Signature Toppings 🍥</span>
                </div>
              </div>
              <div className="pt-1.5 text-center">
                <span className="font-mono text-[11px] font-extrabold text-gray-500 uppercase tracking-widest">Topping Photo Menu</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Allergy Notice Footnote */}
      <p className="text-center text-gray-550 text-xs font-serif italic mt-8 max-w-xl mx-auto">
        🌾 If you have any food allergies, please inform our staff so we can do our due diligence of making your visit as safe as possible.
      </p>
    </div>
  );
}
