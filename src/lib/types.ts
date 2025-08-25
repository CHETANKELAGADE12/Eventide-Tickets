export interface Event {
  id: string;
  name: string;
  category: 'Music' | 'Sports' | 'Arts' | 'Family';
  date: string;
  location: string;
  image: string;
  description: string;
  "data-ai-hint": string;
}

export interface Recommendation {
  eventName: string;
  eventCategory: string;
  eventDate: string;
  eventLocation: string;
  eventDescription: string;
}
