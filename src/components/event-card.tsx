"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Calendar, MapPin, Ticket, PartyPopper, AlertTriangle } from "lucide-react";
import type { Event, Recommendation } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

type EventCardProps = {
  event: Event | Recommendation;
  className?: string;
};

function isEvent(event: Event | Recommendation): event is Event {
  return (event as Event).id !== undefined;
}

export function EventCard({ event, className }: EventCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const { toast } = useToast();

  const eventName = isEvent(event) ? event.name : event.eventName;
  const eventCategory = isEvent(event) ? event.category : event.eventCategory;
  const eventDate = isEvent(event) ? event.date : event.eventDate;
  const eventLocation = isEvent(event) ? event.location : event.eventLocation;
  const eventImage = isEvent(event) ? event.image : `https://picsum.photos/600/400?random=${Math.random()}`;
  const imageHint = isEvent(event) ? event['data-ai-hint'] : 'event concert';

  const handleFavoriteClick = () => {
    const newFavoriteStatus = !isFavorited;
    setIsFavorited(newFavoriteStatus);
    toast({
      title: newFavoriteStatus ? "Added to favorites!" : "Removed from favorites",
      description: `You've ${newFavoriteStatus ? 'added' : 'removed'} ${eventName} ${newFavoriteStatus ? 'to' : 'from'} your favorites.`,
      duration: 3000,
    });
  };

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
          onClick={handleFavoriteClick}
          aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={cn("w-5 h-5 transition-all", { "fill-red-500 text-red-500": isFavorited })} />
        </Button>
      </CardHeader>
      <CardContent className="flex-grow p-4 space-y-2">
        <div className="flex justify-between items-start gap-2">
            <CardTitle as="h3" className="font-headline text-xl">{eventName}</CardTitle>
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
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
              <Ticket className="mr-2" />
              Get Tickets
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline flex items-center gap-2">
                <PartyPopper />
                Confirm Your Tickets
              </DialogTitle>
              <DialogDescription>
                You're about to get tickets for <span className="font-semibold text-primary">{eventName}</span>.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <div className="rounded-lg border bg-card p-4 space-y-2">
                <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-muted-foreground" /> <strong>Date:</strong> {eventDate}</p>
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" /> <strong>Location:</strong> {eventLocation}</p>
              </div>
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-yellow-500/50 bg-yellow-50/50 p-3 text-sm text-yellow-900">
                <AlertTriangle className="w-5 h-5 mt-0.5 text-yellow-500" />
                <p>This is a demo application. No actual tickets will be issued.</p>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </DialogClose>
              <DialogClose asChild>
                 <Button type="submit" onClick={() => toast({ title: "Tickets Confirmed!", description: `Enjoy ${eventName}!`, duration: 3000 })}>
                    Confirm
                  </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
