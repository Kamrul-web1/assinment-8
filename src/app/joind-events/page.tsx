
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Eye,
  Loader2,
  Tag,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";

interface EventItem {
  _id: string;
  title: string;
  image: string;
  eventType: string;
  location: string;
  eventDate: string;
  description: string;
  organizer: string;
  joinId: string;
}

export default function JoinedEventsPage() {
  const { data: session, isPending } = useSession();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      setLoading(false);
      return;
    }

    const fetchJoinedEvents = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joined-events`,
          {
            credentials: "include",
          }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch joined events");
        }

        const data = await res.json();

        setEvents(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load joined events. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, [session, isPending]);

  return (
    <main className="min-h-screen bg-[#f6f8fa] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-7 border-b border-gray-200 pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e5f5f1] px-3 py-1 text-xs font-semibold text-[#079887]">
            <Users size={13} />
            Your Community Activities
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            Joined Events
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
            Keep track of all the community events you have joined.
            Your upcoming activities are listed by event date.
          </p>
        </div>

        {/* Event Count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">
            My Joined Events
          </p>

          <p className="text-xs text-gray-500">
            {events.length} Events Joined
          </p>
        </div>

        {/* Loading */}
        {(loading || isPending) && (
          <div className="flex justify-center py-24">
            <Loader2
              size={38}
              className="animate-spin text-[#0c998b]"
            />
          </div>
        )}

        {/* Login Required */}
        {!loading && !isPending && !session?.user && (
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-20 text-center">
            <Users
              size={45}
              className="mx-auto mb-4 text-[#0c998b]"
            />

            <h2 className="text-xl font-bold text-gray-800">
              Login Required
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Please login to see your joined events.
            </p>

            <Link
              href="/login"
              className="mt-5 inline-flex rounded-lg bg-[#0c998b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087f74]"
            >
              Login Now
            </Link>
          </div>
        )}

        {/* Error */}
        {!loading && !isPending && error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Empty Events */}
        {!loading &&
          !isPending &&
          !error &&
          session?.user &&
          events.length === 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-20 text-center">
              <CalendarDays
                size={45}
                className="mx-auto mb-4 text-[#0c998b]"
              />

              <h2 className="text-xl font-bold text-gray-800">
                No Joined Events Yet
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                You haven't joined any events yet.
                Explore upcoming events and join one!
              </p>

              <Link
                href="/upcoming-events"
                className="mt-5 inline-flex rounded-lg bg-[#0c998b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087f74]"
              >
                Explore Events
              </Link>
            </div>
          )}

        {/* Events Grid */}
        {!loading &&
          !isPending &&
          !error &&
          events.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <div
                  key={event.joinId}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    <img
                      src={event.image || "/placeholder.jpg"}
                      alt={event.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {/* Category */}
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/50 bg-white/90 px-3 py-1 text-[11px] font-bold text-[#0c998b] backdrop-blur-sm">
                      <Tag size={11} />
                      {event.eventType}
                    </span>

                    {/* Date */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-gray-900/85 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                      <CalendarDays size={12} />
                      {event.eventDate}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h2 className="line-clamp-1 text-base font-bold text-gray-900">
                      {event.title}
                    </h2>

                    {/* Location */}
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
                      <MapPin
                        size={14}
                        className="shrink-0 text-[#0c998b]"
                      />
                      <span className="line-clamp-1">
                        {event.location}
                      </span>
                    </p>

                    {/* Description */}
                    <p className="mt-3 line-clamp-2 min-h-9 text-xs leading-5 text-gray-500">
                      {event.description}
                    </p>

                    {/* Organizer */}
                    <div className="mt-3 flex items-center gap-2 border-t border-gray-100 pt-3">
                      <Users size={14} className="text-[#0c998b]" />
                      <span className="line-clamp-1 text-xs text-gray-500">
                        {event.organizer}
                      </span>
                    </div>

                    {/* View Details */}
                    <div className="mt-3">
                      <Link
                        href={`/upcoming-events/${event._id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0c998b] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#087f74]"
                      >
                        <Eye size={15} />
                        View Event
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </main>
  );
}
