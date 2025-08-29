"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { EventCard } from "@/components/event-card";
import { AIRecommendations } from "@/components/ai-recommendations";
import type { Event } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const mockEvents: Event[] = [
  { id: '1', name: 'Starlight Music Festival', category: 'Music', date: 'August 15-17, 2024', location: 'Emerald Valley Park', image: 'https://picsum.photos/id/1015/600/400', description: 'A weekend of amazing music under the stars.', "data-ai-hint": "music festival" },
  { id: '2', name: 'City Marathon Championship', category: 'Sports', date: 'September 5, 2024', location: 'Downtown Metro Area', image: 'https://picsum.photos/id/1079/600/400', description: 'Cheer on the runners in the annual city marathon.', "data-ai-hint": "marathon running" },
  { id: '3', name: 'Modern Art Showcase', category: 'Arts', date: 'September 20 - October 10, 2024', location: 'Metropolitan Art Gallery', image: 'https://picsum.photos/id/1080/600/400', description: 'Explore stunning works from contemporary artists.', "data-ai-hint": "art gallery" },
  { id: '4', name: 'Annual Family Fun Fair', category: 'Family', date: 'August 24, 2024', location: 'Central City Fairgrounds', image: 'https://picsum.photos/id/145/600/400', description: 'Games, rides, and fun for the whole family.', "data-ai-hint": "family fair" },
  { id: '5', name: 'Indie Rock Night', category: 'Music', date: 'August 29, 2024', location: 'The Underground Venue', image: 'https://picsum.photos/id/175/600/400', description: 'Discover your new favorite indie band.', "data-ai-hint": "rock concert" },
  { id: '6', name: 'Premier League Showdown', category: 'Sports', date: 'September 12, 2024', location: 'National Stadium', image: 'https://picsum.photos/id/431/600/400', description: 'A must-see match between top rivals.', "data-ai-hint": "soccer stadium" },
];

const categories = ['All', 'Music', 'Sports', 'Arts', 'Family'] as const;
type Category = typeof categories[number];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  
  const filteredEvents = activeCategory === 'All' 
    ? mockEvents 
    : mockEvents.filter(event => event.category === activeCategory);

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <section className="py-12 md:py-20 text-center bg-card">
          <div className="container mx-auto px-4">
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary tracking-tight">Find Your Next Experience</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              Discover and book tickets for the best events in town. From concerts to festivals, we've got you covered.
            </p>
          </div>
        </section>

        <section id="events" className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center gap-6 mb-10">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Browse Events</h2>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={activeCategory === category ? 'default' : 'outline'}
                    onClick={() => setActiveCategory(category)}
                    className={cn("capitalize font-semibold rounded-full px-6", activeCategory === category ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'border-primary/50 text-primary hover:bg-primary/10')}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        <AIRecommendations />
      </main>
      <footer className="py-8 bg-card mt-12">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Eventide Tickets. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
