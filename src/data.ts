export interface TicketItem {
  id: string;
  name: string;
  price: number;
  description: string;
  tagline?: string;
}

export interface CoffeeSyrup {
  name: string;
  price: number;
}

export const BOOKING_TICKETS: TicketItem[] = [
  {
    id: 'half_hour',
    name: 'Half Hour Lounge Visit',
    price: 12.00,
    description: 'A delightful 30 minute excursion into our interactive cat lounge. Meet, cuddle, and play with our lovely feline residents.',
    tagline: 'Short & Sweet'
  },
  {
    id: 'one_hour',
    name: 'One Hour Lounge Visit',
    price: 20.00,
    description: 'A full 60 minute immersive cat lounge session. Plenty of time to bond, relax, study, and let the kitties curl up in your lap.',
    tagline: 'A Truly Restful Hour'
  }
];

export const MONTHLY_PASSES: TicketItem[] = [
  {
    id: 'kitten_pass',
    name: 'Kitten Pass',
    price: 50.00,
    description: 'Includes 4 hours of interactive cat lounge access per month. Perfect for casual snuggling and sweet midweek destressing sessions.',
    tagline: 'Monthly Subscription'
  },
  {
    id: 'lion_pass',
    name: 'Lion Pass',
    price: 75.00,
    description: 'Includes 8 hours of cat lounge access per month. Excellent value for frequent cat lovers and students looking for quiet companion workspaces.',
    tagline: 'Frequent Visitor'
  },
  {
    id: 'tiger_pass',
    name: 'Tiger Pass',
    price: 100.00,
    description: 'Includes absolute UNLIMITED cat lounge access. Step in whenever we are open and become an honorary member of our cozy calico community.',
    tagline: 'Unlimited Purrfection'
  },
  {
    id: 'gift_card',
    name: 'Cat Cafe Gift Card ($60 Value)',
    price: 60.00,
    description: 'A beautiful digital gift card loaded with $60 value, sent straight to your email. Redeemable for lounge admission visits, ramen, or specialty drinks.',
    tagline: 'Digital Gift Card'
  }
];

// Verified Board Menu items
export const CAFE_DRINKS = [
  {
    id: 'local_coffee',
    name: 'Local Roasted Coffee',
    price: 3.50,
    description: 'Freshly roasted local coffee blend. Rich, aromatic, and perfectly balanced. Milk & creamers are freely available at the counter.',
    category: 'Local Coffee'
  },
  {
    id: 'iced_coffee',
    name: 'Iced Coffee',
    price: 4.00,
    description: 'Slow-chilled robust coffee poured over ice. Deliciously refreshing. Whipped cream add-on is available upon request.',
    hasSyrups: true,
    category: 'Iced Coffee'
  },
  {
    id: 'premium_teas',
    name: 'Premium Teas',
    price: 2.00,
    description: 'High-grade tea leaves served either soothingly Hot or deeply chilled on Cold Ice. Choose from Black, Green, or Fruit tea.',
    options: ['Black', 'Green', 'Fruit'],
    category: 'Premium Teas'
  },
  {
    id: 'boba_refresher',
    name: 'Popping Boba Refreshers',
    price: 5.00,
    description: 'A vibrant sparkling fruit beverage. Customize below with your favorite fruit juice base, popping bubbles, and sweetness syrup pumps.',
    hasCustomizer: true,
    category: 'Specialties'
  },
  {
    id: 'dirty_soda',
    name: 'Build Your Own Dirty Soda',
    price: 4.00,
    description: 'An authentic Western specialty! Choose your refrigerated soda base, mix in a smooth silky creamer shot, pick sweetness levels, and finish with sweet toppings.',
    hasCustomizer: true,
    category: 'Specialties'
  }
];

export const SYRUP_OPTIONS = ['Vanilla', 'Caramel', 'Strawberry', 'Brown Sugar', 'Mango'];
export const BOBA_BASES = ['Lemonade', 'Apple Juice'];
export const BOBA_BUBBLES = ['Strawberry bubbles', 'Mango bubbles'];

export const SODA_BASES = ['Dr. Pepper', 'Coke', 'Crush', 'Ramune', 'Diet Dr. Pepper', 'Diet Coke'];
export const SODA_CREAMERS = ['French Vanilla', 'Sweet Cream', 'Dairy Free Oatmilk French Vanilla'];
export const SODA_TOPPINGS = ['Regular Whipped Cream', 'Dairy Free Whipped Cream', 'Crushed Oreos', 'Mini M&Ms', 'Sprinkles', 'Cinnamon Sugar', 'Maraschino Cherries'];
export const SODA_SWEETNESS = ['Less', 'Reg', 'Very'];
export const ICE_LEVELS = ['Light', 'Full', 'None'];

export const FAQS = [
  // Our Separate Spaces
  {
    category: 'Our Separate Spaces',
    q: 'Are the cats and food completely separated?',
    a: 'Yes. The health and safety of our guests and cats is our top priority. The cafe area and the cat lounge are two completely separate spaces, separated by a secure "buffer room." This design ensures that no cats will ever be in the cafe area where food is prepared and consumed, and no food or drinks are allowed inside the cat lounge.'
  },
  {
    category: 'Our Separate Spaces',
    q: 'I have cat allergies. Can I still visit?',
    a: 'Absolutely! Our cafe area is entirely free of cats. The cat lounge is a separate, sealed space, which significantly reduces the presence of cat dander in the cafe. This allows guests with cat allergies to enjoy our food, drinks, and snacks in a cat-free environment and still be able to watch our feline friends through the window from the cafe area.'
  },
  // Cafe & Cat Lounge Access
  {
    category: 'Cafe & Cat Lounge Access',
    q: 'Can I visit the cafe area without paying admission?',
    a: 'Yes! Our cafe area is free to enter and open to everyone at any time. You can come in to enjoy our delicious ramen, coffee, and other menu items and take them to-go, or sit and relax.'
  },
  {
    category: 'Cafe & Cat Lounge Access',
    q: 'How do I get into the cat lounge?',
    a: 'To enter the cat lounge and spend time with our cats, you must purchase a time-based admission ticket. This helps us ensure a safe and comfortable environment for the cats by managing the number of guests in the lounge at any given time.'
  },
  // Reservations & Pricing
  {
    category: 'Reservations & Pricing',
    q: 'Do I need a reservation to visit the cafe?',
    a: 'We highly recommend making a reservation online to guarantee your spot in the cat lounge. Walk-ins are welcome if space is available, but admission is not guaranteed without a prior booking.'
  },
  {
    category: 'Reservations & Pricing',
    q: 'How much does a visit cost?',
    a: 'We have a simple pricing structure for cat lounge admission:\n\nHalf-hour visit: $12 per person\nOne-hour visit: $20 per person'
  },
  {
    category: 'Reservations & Pricing',
    q: 'Do you offer any discounts?',
    a: 'Yes! We offer punch cards that provide your 6th visit free after 5 visits. We also have bundle deals that discount the ramen when you purchase it with cat lounge admission.'
  },
  // The Cats
  {
    category: 'The Cats',
    q: 'Can I adopt a cat from the cafe?',
    a: 'Yes! All of the cats in our lounge are adoptable. We partner with Homeward Bound animal shelter to find forever homes for these wonderful cats. If you fall in love with a cat, you can fill out an adoption application. Our staff can answer any questions and guide you through the process.'
  },
  {
    category: 'The Cats',
    q: 'What is the cat-to-human ratio in the lounge?',
    a: 'We have a limited capacity to ensure a calm and stress-free environment for our cats. The ratio is carefully managed to prevent overcrowding, and is around 1:1.'
  },
  {
    category: 'The Cats',
    q: 'Are all your cats friendly?',
    a: 'Our cats are chosen for their friendly and social personalities. However, please remember that they are living creatures and can get tired or overstimulated. We ask that you respect their space and follow our rules for interaction.'
  },
  // Cafe & Lounge Rules
  {
    category: 'Cafe & Lounge Rules',
    q: 'What are the rules for interacting with the cats?',
    a: 'To ensure the safety and happiness of our cats, we ask that you please:\n\nDo not pick up the cats.\nDo not feed the cats any human food.\nDo not use flash photography.\nAlways use a calm, gentle voice.\nSupervise children closely.'
  },
  {
    category: 'Cafe & Lounge Rules',
    q: 'Can I bring my own cat to the cafe?',
    a: 'For the safety of our resident cats and to comply with health regulations, outside animals are not permitted.'
  },
  {
    category: 'Cafe & Lounge Rules',
    q: 'Is there an age limit for the cat lounge?',
    a: 'Children of any age are welcome in the lounge! Children aged 2 and under enter for free and do not require a ticket. All children aged 13 and under must be accompanied by a supervising adult.'
  },
  {
    category: 'Cafe & Lounge Rules',
    q: 'Can I bring outside food and drinks?',
    a: 'Our menu includes a variety of delicious food and drinks for you to enjoy, but you are permitted to bring outside food & drinks into the cafe.'
  }
];
