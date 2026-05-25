import React from 'react';
import { motion } from 'motion/react';

interface EventItem {
  id: string;
  name: string;
  price: string;
  duration: string;
  age: string;
  description: string;
  longBlurb?: string;
  isAvailableSoon?: boolean;
  imagePath: string;
  fallbackImage: string;
  availableTimes: string[];
}

const EVENTS_DATA: EventItem[] = [
  {
    id: 'yoga_cats',
    name: 'Yoga with Cats (Age 16+)',
    price: '$30',
    duration: '60 mins',
    age: 'Age 16+',
    description: 'Join us for a unique, hour long gentle yoga session led by a professional yoga instructor inside the cat lounge. Experience the ultimate destressing environment as our adoptable cats and kittens wander, play, or nap around you!',
    longBlurb: 'This class is designed for people aged 16+ to ensure a focused environment.\n\nYour ticket includes a free drink of choice (Coffee, Tea, Sodas, etc.) that you can enjoy in the cafe before or after your class. Yoga mats are provided, but you are welcome to bring your own!',
    imagePath: 'src/assets/events/yoga_cats.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    isAvailableSoon: true,
    availableTimes: [
      'Every Saturday morning at 10:00 AM',
      'Select Wednesday evenings at 6:30 PM'
    ]
  },
  {
    id: 'sound_healing',
    name: 'Sound Healing with Cats (Age 16+)',
    price: '$30',
    duration: '60 mins',
    age: 'Age 16+',
    description: 'This session uses the soothing vibrations of singing bowls and chimes to create a peaceful atmosphere, complemented by the grounding presence of cats roaming or resting nearby.',
    longBlurb: 'It is a unique, quiet environment designed to help you slow down, de-stress, and reset. Surrounded by the gentle calming presence of our sanctuary adoptable cats.',
    imagePath: 'src/assets/events/sound_healing.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=800',
    isAvailableSoon: true,
    availableTimes: [
      'Every Sunday evening at 5:00 PM',
      'Bi-weekly Thursday nights at 7:00 PM'
    ]
  },
  {
    id: 'dnd_cats',
    name: '🎲 Dungeons & Dragons With Cats! 🐾',
    price: '$45',
    duration: '3 hours',
    age: 'Age 13+',
    description: 'Join us for a beginner-friendly 3 hour Dungeons & Dragons adventure! No experience or gear is needed—our Dungeon Master provides everything for your quest while our adoptable cats join the party to "help" you roll.',
    longBlurb: 'Includes the guided game and a free coffee, tea, or specialty beverage from the cafe to be enjoyed before or after the game!',
    imagePath: 'src/assets/events/dnd_cats.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&q=80&w=800',
    isAvailableSoon: true,
    availableTimes: [
      'Every Friday evening starting at 6:00 PM',
      'Select Saturday afternoons starting at 2:30 PM'
    ]
  },
  {
    id: 'card_reading',
    name: 'Card Reading With Cats (Age 16+)',
    price: '$30',
    duration: '60 mins',
    age: 'Age 16+',
    description: 'This 60 minute session offers a calm environment to relax with the cats in a small group. Each guest will receive a private 10 minute card reading conducted individually while the rest of the group enjoys time in the lounge.',
    longBlurb: 'Includes the personalized reading, full access to the cat lounge for the hour, and a free drink of choice before or after the event.',
    imagePath: 'src/assets/events/card_reading.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1572916138139-446757b3f9dc?auto=format&fit=crop&q=80&w=800',
    isAvailableSoon: true,
    availableTimes: [
      'Every Wednesday afternoon from 4:00 PM',
      'Every Sunday early afternoon from 1:00 PM'
    ]
  }
];

interface EventsSectionProps {
  onLaunchAcuity: (url: string) => void;
}

export function EventsSection({ onLaunchAcuity }: EventsSectionProps) {
  const handleBookEvent = (eventId: string) => {
    let url = '';
    if (eventId === 'yoga_cats') {
      url = 'https://app.acuityscheduling.com/schedule.php?owner=36746772&appointmentType=85055667&ref=embedded_csp';
    } else if (eventId === 'sound_healing') {
      url = 'https://calicocatcafenj.as.me/soundhealing';
    } else if (eventId === 'dnd_cats') {
      url = 'https://calicocatcafenj.as.me/dungeonsanddragons';
    } else if (eventId === 'card_reading') {
      url = 'https://calicocatcafenj.as.me/?appointmentType=89335773';
    }
    if (url) {
      onLaunchAcuity(url);
    }
  };

  return (
    <div className="space-y-12">
      {/* Playful & Cozy Header block */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 bg-[#E67E22]/10 text-[#D35400] border border-[#E67E22]/30 font-mono text-xs uppercase tracking-widest font-black py-1.5 px-3 rounded-md shadow-xs">
          🐱 Purr-fect Gatherings
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-none mt-2">
          Special Events
        </h2>
        <p className="text-gray-700 text-sm leading-relaxed max-w-xl mx-auto">
          From relaxing zen sessions to fun roleplaying nights, we host playful and unique community gatherings inside our safe cat sanctuary.
        </p>
      </div>

      {/* Arrival Rule Banner */}
      <div className="bg-[#FAF6F0] border-2 border-brand-peach/40 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto text-left shadow-2xs">
        <p className="text-gray-850 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <span className="text-lg">⏰</span>
          <span>Please arrive at least <strong>5 minutes early</strong> to settle in and avoid disturbing the class once it has begun!</span>
        </p>
      </div>

      {/* Events Cards Grid - Playful drop shadows and hand-drawn border styling */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {EVENTS_DATA.map((event) => (
          <motion.div
            key={event.id}
            whileHover={{ y: -5, scale: 1.01 }}
            className="bg-[#FFFDF9] border-2 border-[#5A3D2D]/10 rounded-2xl overflow-hidden hover:border-brand-peach/40 shadow-[4px_4px_0px_0px_rgba(90,61,45,0.08)] hover:shadow-[6px_6px_0px_0px_rgba(233,157,129,0.3)] transition-all flex flex-col justify-between"
          >
            <div className="relative h-48 overflow-hidden bg-gray-50 group border-b border-[#5A3D2D]/5">
              {/* Event Cover Image with fallback file path behavior */}
              <img
                src={event.imagePath}
                alt={event.name}
                onError={(e) => {
                  e.currentTarget.src = event.fallbackImage;
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="bg-[#3F2314] text-white font-mono text-xs px-2.5 py-1 rounded-full uppercase font-bold shadow-xs">
                  {event.age}
                </span>
              </div>
              <div className="absolute bottom-3 right-3 bg-white/95 text-[#3F2314] font-serif font-black text-xs sm:text-sm px-3 py-1.5 rounded-xl shadow-xs border border-brand-peach/20">
                {event.price} / {event.duration}
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between text-left">
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-black text-[#3F2314] tracking-tight leading-tight">
                  {event.name}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed font-semibold">
                  {event.description}
                </p>
              </div>

              {/* Directly load booking page to honors user request */}
              <div className="pt-4 border-t border-dashed border-gray-150 mt-4">
                <button
                  onClick={() => handleBookEvent(event.id)}
                  className="w-full bg-[#3F2314] text-white hover:bg-[#25130A] font-serif font-extrabold text-sm py-3 rounded-xl transition duration-300 shadow-sm cursor-pointer hover:shadow-md text-center inline-block max-w-full animate-pulse-subtle"
                >
                  Book Event & View Times
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
