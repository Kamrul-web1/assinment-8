
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Users,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

interface EventItem {
  _id: string;
  title: string;
  image: string;
  eventType: string;
  location: string;
  eventDate: string;
  description: string;
  organizer?: string;
}

export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/events/${id}`
        );

        if (!response.ok) {
          throw new Error("Event not found");
        }

        const data = await response.json();
        setEvent(data);
      } catch (error) {
        console.error(error);
        toast.error("Event details load করা যায়নি");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEvent();
    }
  }, [id]);

  const handleJoin = async () => {
    try {
      setJoining(true);

      const response = await fetch(
        `http://localhost:5000/events/${id}/join`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Join করা যায়নি");
      }

      toast.success(data.message || "Successfully joined the event!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-green-600" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Event Not Found
        </h2>
        <Link
          href="/upcoming-events"
          className="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700"
        >
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/upcoming-events"
          className="mb-7 inline-flex items-center gap-2 font-medium text-green-700 hover:text-green-800"
        >
          <ArrowLeft size={18} />
          Back to Upcoming Events
        </Link>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="h-[260px] w-full bg-gray-100 sm:h-[400px]">
            {event.image && (
              <img
                src={event.image}
                alt={event.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="p-5 sm:p-8">
            <span className="inline-block rounded-full bg-green-50 px-4 py-1.5 text-sm font-semibold text-green-700">
              {event.eventType}
            </span>

            <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
              {event.title}
            </h1>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <CalendarDays className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Event Date</p>
                  <p className="font-semibold text-gray-800">
                    {event.eventDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <MapPin className="text-green-600" size={22} />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold text-gray-800">
                    {event.location}
                  </p>
                </div>
              </div>

              {event.organizer && (
                <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 sm:col-span-2">
                  <Users className="text-green-600" size={22} />
                  <div>
                    <p className="text-sm text-gray-500">Organizer</p>
                    <p className="font-semibold text-gray-800">
                      {event.organizer}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-900">
                About This Event
              </h2>

              <p className="mt-3 whitespace-pre-line leading-7 text-gray-600">
                {event.description}
              </p>
            </div>

            <button
              onClick={handleJoin}
              disabled={joining}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {joining ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Joining...
                </>
              ) : (
                "Join This Event"
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
