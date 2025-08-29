"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Bot, Loader2, Sparkles } from "lucide-react";

import { getAIRecommendations } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EventCard } from "./event-card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/90">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Recommendations
        </>
      )}
    </Button>
  );
}

export function AIRecommendations() {
  const [state, formAction] = useFormState(getAIRecommendations, {
    message: "",
    recommendations: [],
    errors: {},
  });

  return (
    <section id="ai-recommendations" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Can't Decide?</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Let our AI assistant curate a list of events just for you. Tell us what you like and what you've seen before.
          </p>
        </div>

        <Card className="shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-2 p-6 md:p-8 bg-card border-b md:border-b-0 md:border-r border-border">
              <form action={formAction}>
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="font-headline flex items-center gap-2 text-2xl">
                    <Bot /> AI Recommendation Engine
                  </CardTitle>
                  <CardDescription className="pt-2">
                    The more details you provide, the better the recommendations.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="userPreferences">Your Preferences</Label>
                    <Textarea
                      id="userPreferences"
                      name="userPreferences"
                      placeholder="e.g., 'I love indie rock bands, outdoor festivals, and stand-up comedy.'"
                      rows={4}
                    />
                    {state.errors?.userPreferences && <p className="text-sm font-medium text-destructive mt-1">{state.errors.userPreferences[0]}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pastBookings">Past Bookings</Label>
                    <Textarea
                      id="pastBookings"
                      name="pastBookings"
                      placeholder="e.g., 'Last month I went to the 'Summer Jam Fest' and saw 'The Laugh Factory Tour'.'"
                      rows={4}
                    />
                    {state.errors?.pastBookings && <p className="text-sm font-medium text-destructive mt-1">{state.errors.pastBookings[0]}</p>}
                  </div>
                </CardContent>
                <CardFooter className="p-0 pt-6">
                  <SubmitButton />
                </CardFooter>
              </form>
            </div>

            <div className="md:col-span-3 p-6 md:p-8">
              {state.recommendations && state.recommendations.length > 0 ? (
                  <Carousel
                    opts={{
                      align: "start",
                    }}
                    className="w-full"
                  >
                    <CarouselContent className="-ml-4">
                      {state.recommendations.map((rec, index) => (
                        <CarouselItem key={index} className="pl-4 basis-full md:basis-1/2">
                          <div className="p-1 h-full">
                            <EventCard event={rec} className="h-full"/>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="ml-14" />
                    <CarouselNext className="mr-14" />
                  </Carousel>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 text-center bg-background">
                      <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="font-headline text-xl font-semibold">Your recommendations will appear here</h3>
                      <p className="text-muted-foreground mt-1">Fill out the form to get started!</p>
                  </div>
                )}
                {state.message && state.message !== 'Success' && (!state.recommendations || state.recommendations?.length === 0) && (
                  <Alert variant="destructive" className="mt-4">
                    <AlertTitle>Oops!</AlertTitle>
                    <AlertDescription>{state.message}</AlertDescription>
                  </Alert>
                )}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
