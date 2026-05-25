import { motion } from 'motion/react';
import { 
  Heart, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';

export function CatGallery() {
  const handleLaunchRoster = () => {
    window.open('https://www.homewardboundnj.org/calico-cat-cafe', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-16">
      {/* Cafe & Lounge Snaps */}
      <div className="space-y-6 pt-2 text-left max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[#E67E22] font-mono text-xs uppercase tracking-widest font-extrabold bg-[#E67E22]/10 px-2.5 py-1 rounded">
            Cafe & Lounge Snaps
          </span>
          <h4 className="font-serif text-2xl md:text-3xl font-extrabold text-gray-900 mt-2">
            A Glimpse of Our Cozy Sanctuary
          </h4>
          <p className="text-gray-700 text-xs md:text-sm font-medium mt-2 leading-relaxed">
            Take a look at real moments from inside our specialized cat lounge and our custom handcrafted drinks served in the cafe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 max-w-3xl mx-auto">
          {/* Snap 1 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-[#FFFDF9] border border-gray-200 rounded-2xl overflow-hidden shadow-2xs group flex flex-col h-full"
          >
            <div className="relative h-44 overflow-hidden bg-gray-100 shrink-0">
              <img 
                src="src/assets/cat1.png" 
                alt="Inside Calico Cat Lounge" 
                referrerPolicy="no-referrer"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=600"; }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-3 left-3 bg-gray-950/90 text-white font-mono text-xs font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider">
                Inside the Lounge
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-start space-y-1.5">
              <h5 className="font-serif font-black text-sm md:text-base text-gray-900 leading-tight">The Lounge</h5>
              <p className="text-gray-800 text-xs leading-relaxed font-semibold">
                The lounge is a cozy space designed and crafted by local volunteers who put hand painted custom paintings all over the walls and ceiling.
              </p>
            </div>
          </motion.div>

          {/* Snap 2 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-[#FFFDF9] border border-gray-200 rounded-2xl overflow-hidden shadow-2xs group flex flex-col h-full"
          >
            <div className="relative h-44 overflow-hidden bg-gray-100 shrink-0">
              <img 
                src="src/assets/lounge-interior.jpg" 
                alt="Cozy Drinks at Calico" 
                referrerPolicy="no-referrer"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600"; }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-3 left-3 bg-[#E67E22]/95 text-white font-mono text-xs font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider">
                Cozy Specialties
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-start space-y-1.5">
              <h5 className="font-serif font-black text-sm md:text-base text-gray-900 leading-tight">Handcrafted Beverages</h5>
              <p className="text-gray-800 text-xs leading-relaxed font-semibold">
                Treat yourself! Our beautiful café counters serve coffee, customizable popping boba refreshers, sweet dirty sodas, and instant ramen bowls.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Visual Landmark Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-4 border-t border-gray-100">
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-none overflow-visible">
          Saving Lives, One Purr at a Time
        </h2>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed font-semibold">
          We proudly partner with Homeward Bound Pet Adoption Center to provide a warm, cage-free sanctuary where adoptable rescue cats can play, socialize, and connect with their forever families.
        </p>
      </div>

      {/* Adoptions Success Metric Box */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative bg-[#FFFDF9] border border-[#E67E22]/30 rounded-2xl p-5 md:p-6 shadow-xs text-center max-w-lg mx-auto overflow-hidden group/box"
      >
        {/* Soft decorative background pattern */}
        <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#E67E22]/5 blur-lg" />
        <div className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-[#E67E22]/5 blur-lg" />

        <div className="space-y-2 relative z-10 flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-[#E67E22]/10 text-[#E67E22] flex items-center justify-center border border-[#E67E22]/20 shadow-3xs mb-1">
            <Award className="w-5 h-5 stroke-1.5" />
          </div>
          
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold text-[#E67E22] tracking-wider uppercase bg-[#E67E22]/10 px-2 py-0.5 rounded-md inline-block">
              Adoption Milestones
            </span>
            <div className="font-serif text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              240+ Successful Adoptions!
            </div>
            <p className="text-gray-700 text-xs md:text-sm mt-1 max-w-sm font-semibold leading-relaxed">
              Celebrating over 240 successful adoptions across South Jersey since our grand opening on October 1st.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Meet Our Residents Live Section */}
      <div id="residents-link-panel" className="max-w-3xl mx-auto">
        <motion.div 
          className="bg-white border-3 border-gray-100 hover:border-[#E67E22]/30 rounded-3xl p-8 md:p-12 shadow-sm text-left flex flex-col md:flex-row items-center gap-8 md:gap-12 transition-all duration-300 relative overflow-hidden group"
        >
          {/* Subtle decor tag */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#E67E22]/5 rounded-bl-full pointer-events-none" />

          {/* Left Text Column */}
          <div className="flex-1 space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1 bg-[#E67E22]/10 text-[#E67E22] font-mono text-xs font-extrabold uppercase px-2 py-1 rounded">
              <Sparkles className="w-3 h-3 text-[#F39C12]" /> Meet Our Current Residents
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Looking for a New Best Friend?
            </h3>
            <p className="text-gray-700 text-xs md:text-sm leading-relaxed font-medium">
              Want to see which feline friends are currently hanging out in the lounge? Click below to view Homeward Bound's live roster page. The list gets updated directly by the shelter frequently, though it may not always be 100% accurate to the exact hour!
            </p>
          </div>

          {/* Right Action Button Column */}
          <div className="shrink-0 w-full md:w-auto relative z-10 text-center">
            <button
              onClick={handleLaunchRoster}
              className="w-full md:w-auto bg-[#E67E22] hover:bg-[#D35400] text-white font-serif font-bold text-sm px-8 py-4.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center cursor-pointer border border-[#E67E22]"
            >
              <span>View Current Adoptable Cats</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Success Stories */}
      <div className="space-y-6 pt-10 border-t border-gray-100 text-left max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-emerald-700 font-mono text-xs uppercase tracking-widest font-extrabold bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100/50">
            Success Stories
          </span>
          <h4 className="font-serif text-2xl md:text-3xl font-extrabold text-gray-900 mt-2">
            Beloved Forever Home Happy Tails
          </h4>
          <p className="text-gray-700 text-xs md:text-sm font-medium mt-2 leading-relaxed">
            Meet several of our extraordinary rescue cats who captured hearts and found special caring families.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 max-w-3xl mx-auto">
          {/* Snap 3 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-[#FFFDF9] border border-gray-200 rounded-2xl overflow-hidden shadow-2xs group flex flex-col h-full"
          >
            <div className="relative h-44 overflow-hidden bg-gray-100 shrink-0">
              <img 
                src="src/assets/cat2.png" 
                alt="Sable adopted wobbly cat" 
                referrerPolicy="no-referrer"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600"; }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-3 left-3 bg-emerald-800 text-white font-mono text-xs font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider">
                Happily Adopted
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-start space-y-1.5">
              <h5 className="font-serif font-black text-sm md:text-base text-gray-900 leading-tight">Sable's Big Steps</h5>
              <p className="text-gray-800 text-xs leading-relaxed font-semibold">
                Sable, our beloved wobbly-cat resident, captured everyone's hearts during her stay at the lounge. Since finding her perfect forever family, she has truly blossomed—and now enjoys going on adventurous, leashed neighborhood walks with her new owners!
              </p>
            </div>
          </motion.div>

          {/* Snap 4 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-[#FFFDF9] border border-gray-200 rounded-2xl overflow-hidden shadow-2xs group flex flex-col h-full"
          >
            <div className="relative h-44 overflow-hidden bg-gray-100 shrink-0">
              <img 
                src="src/assets/cat3.png" 
                alt="Spicy Pickle and Onion Pickle adopted bonded pair" 
                referrerPolicy="no-referrer"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=600"; }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-3 left-3 bg-emerald-800 text-white font-mono text-xs font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider">
                Happily Adopted
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-start space-y-1.5">
              <h5 className="font-serif font-black text-sm md:text-base text-gray-900 leading-tight">Spicy Pickle & Onion Pickle</h5>
              <p className="text-gray-800 text-xs leading-relaxed font-semibold">
                Our adorable bonded duo, Spicy Pickle and Onion Pickle, were cozy favorites in our nursery. In a beautiful twist of fate, a wonderful adopter fell in love with both siblings as well as Starbucks and Dewey, opening their home and hearts to all four kittens together!
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Our Partners Badges Row */}
      <div className="space-y-6 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Supporter 1 */}
          <div className="bg-[#FFFDF9] border border-gray-100 rounded-2xl p-6 text-center flex flex-col items-center justify-center space-y-3 shadow-2xs hover:shadow-sm transition-all duration-300">
            <span className="font-mono text-xs font-bold text-[#E67E22] uppercase tracking-wider bg-[#E67E22]/10 px-2.5 py-1 rounded inline-block">
              Shelter Partner
            </span>
            <h5 className="font-serif text-base font-extrabold text-gray-900 leading-tight text-center">
              Homeward Bound Pet Adoption Center
            </h5>
            <p className="text-gray-700 text-xs leading-relaxed font-semibold text-center">
              Located in Blackwood, NJ. They facilitate our entire rescue intake process and manage all adoption applications.
            </p>
          </div>

          {/* Supporter 2 */}
          <div className="bg-[#FFFDF9] border border-gray-100 rounded-2xl p-6 text-center flex flex-col items-center justify-center space-y-3 shadow-2xs hover:shadow-sm transition-all duration-300">
            <span className="font-mono text-xs font-bold text-[#E67E22] uppercase tracking-wider bg-[#E67E22]/10 px-2.5 py-1 rounded inline-block">
              Local Vet Partner
            </span>
            <h5 className="font-serif text-base font-extrabold text-gray-900 leading-tight text-center">
              Animals First Veterinary Clinic
            </h5>
            <p className="text-gray-700 text-xs leading-relaxed font-semibold text-center">
              Based in Haddon Township, NJ. Provides exceptional kitten and adult cat veterinary checkups.
            </p>
          </div>

          {/* Supporter 3 */}
          <div className="bg-[#FFFDF9] border border-gray-100 rounded-2xl p-6 text-center flex flex-col items-center justify-center space-y-3 shadow-2xs hover:shadow-sm transition-all duration-300">
            <span className="font-mono text-xs font-bold text-[#E67E22] uppercase tracking-wider bg-[#E67E22]/10 px-2.5 py-1 rounded inline-block">
              Adoptive Starter Kits
            </span>
            <h5 className="font-serif text-base font-extrabold text-gray-900 leading-tight text-center">
              Garden State Pet Center
            </h5>
            <p className="text-gray-700 text-xs leading-relaxed font-semibold text-center">
              Located in Audubon, NJ. Generously provides complete starter kits to everyone who adopts a cat from our lounge!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
