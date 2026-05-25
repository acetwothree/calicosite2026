export interface Cat {
  id: string;
  name: string;
  breed: string;
  gender: 'Male' | 'Female';
  age: string; // e.g. "2 years", "6 months"
  description: string;
  personality: string[]; // e.g., ["Playful", "Cuddle Bug"]
  likes: string[];
  dislikes: string[];
  status: 'Adoptable' | 'Adoption Pending' | 'Adopted';
  image: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  date: string;
  timeSlot: string;
  guests: number;
  sessionType: 'Single Entry' | 'Private Rental';
  price: number;
  status: 'Confirmed' | 'Pending' | 'Completed';
  waiverSigned: boolean;
  dateCreated: string;
}

export interface MenuItem {
  id: string;
  name: string;
  type: 'drink' | 'food' | 'merch';
  price: number;
  description: string;
  image: string;
  isPopular?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'cat';
  text: string;
  timestamp: string;
}
