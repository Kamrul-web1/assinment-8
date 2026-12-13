
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Users,
  Eye,
  Loader2,
  Search,
  PlusCircle,
  Tag,
} from "lucide-react";
import Link from "next/link";

interface EventItem {
  _id: string;
  title: string;
  image: string;
  eventType: string;
  location: string;
  eventDate: string;
  description: string;
  organizer: string;
}

const categories = [
  "All",
  "Donation",
  "Cleanup",
  "Plantation",
  "Winter Relief",
  "Food Drive",
  "Health Camp",
  "Education",
];

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(
         `${process.env.NEXT_PUBLIC_API_URL}/all-upcoming-events`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch events");
        }

        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load upcoming events. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Search and Category Filter
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const categoryMatch =
        selectedCategory === "All" ||
        event.eventType?.toLowerCase().trim() ===
          selectedCategory.toLowerCase().trim();

      const searchMatch = [
        event.title,
        event.location,
        event.eventType,
        event.organizer,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      return categoryMatch && searchMatch;
    });
  }, [events, selectedCategory, search]);

  return (
    <main className="min-h-screen bg-[#f6f8fa] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-5 border-b border-gray-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e5f5f1] px-3 py-1 text-xs font-semibold text-[#079887]">
              <CalendarDays size={13} />
              Future Community Drives
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
              Upcoming Events
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              Discover verified volunteer initiatives scheduled for
              upcoming dates. Past events are automatically excluded
              so you can focus on active drives that need support.
            </p>
          </div>

          <Link
            href="/create-event"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0c998b] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#087f74]"
          >
            <PlusCircle size={17} />
            Create Event
          </Link>
        </div>

        {/* Category and Search */}
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "border-[#0c998b] bg-[#0c998b] text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-[#0c998b] hover:text-[#0c998b]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:max-w-64">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search events or areas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-xs text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#0c998b] focus:ring-2 focus:ring-[#0c998b]/10"
            />
          </div>
        </div>

        {/* Event Count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">
            Explore Events
          </p>

          <p className="text-xs text-gray-500">
            {filteredEvents.length} Events Found
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-24">
            <Loader2
              size={38}
              className="animate-spin text-[#0c998b]"
            />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Empty Events */}
        {!loading && !error && filteredEvents.length === 0 && (
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-20 text-center">
            <CalendarDays
              size={45}
              className="mx-auto mb-4 text-[#0c998b]"
            />

            <h2 className="text-xl font-bold text-gray-800">
              No Events Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try another category or search for something else.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-5 rounded-lg bg-[#0c998b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#087f74]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Events Grid */}
        {!loading && !error && filteredEvents.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <div
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <img
                    src={event.image || "/placeholder.jpg"}
                    alt={event.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* Category Badge */}
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/50 bg-white/90 px-3 py-1 text-[11px] font-bold text-[#0c998b] backdrop-blur-sm">
                    <Tag size={11} />
                    {event.eventType}
                  </span>

                  {/* Date Badge */}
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

                  {/* View Button */}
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

        {/* Footer */}
      

      </div>
    </main>
  );
}
