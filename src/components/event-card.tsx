"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Calendar, MapPin } from "lucide-react";
import type { Event, Recommendation } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type EventCardProps = {
  event: Event | Recommendation;
  className?: string;
};

// Type guard to check if event is of type Event
function isEvent(event: Event | Recommendation): event is Event {
  return (event as Event).id !== undefined;
}

export function EventCard({ event, className }: EventCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const eventName = isEvent(event) ? event.name : event.eventName;
  const eventCategory = isEvent(event) ? event.category : event.eventCategory;
  const eventDate = isEvent(event) ? event.date : event.eventDate;
  const eventLocation = isEvent(event) ? event.location : event.eventLocation;
  const eventImage = isEvent(event) ? event.image : `https://placehold.co/600x400.png`;
  const imageHint = isEvent(event) ? event['data-ai-hint'] : 'event concert';

  return (
    <Card className={cn("w-full flex flex-col overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 duration-300 ease-in-out", className)}>
      <CardHeader className="p-0 relative">
        <Image
          src={eventImage}
          alt={eventName}
          width={600}
          height={400}
          className="object-cover w-full aspect-[3/2]"
          data-ai-hint={imageHint}
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-3 right-3 rounded-full h-9 w-9 bg-white/80 backdrop-blur-sm hover:bg-white text-slate-600 hover:text-red-500"
          onClick={() => setIsFavorited(!isFavorited)}
          aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={cn("w-5 h-5 transition-all", { "fill-red-500 text-red-500": isFavorited })} />
        </Button>
      </CardHeader>
      <CardContent className="flex-grow p-4 space-y-2">
        <div className="flex justify-between items-start gap-2">
            <CardTitle className="font-headline text-xl">{eventName}</CardTitle>
            <Badge variant="outline" className="capitalize shrink-0 border-primary text-primary">{eventCategory}</Badge>
        </div>
        <div className="space-y-1 text-sm text-muted-foreground">
            <CardDescription className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> <span>{eventDate}</span>
            </CardDescription>
            <CardDescription className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> <span>{eventLocation}</span>
            </CardDescription>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            Get Tickets
        </Button>
      </CardFooter>
    </Card>
  );
}
