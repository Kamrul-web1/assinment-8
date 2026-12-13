
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Users,
  Eye,
  Tag,
} from "lucide-react";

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

async function getUpcomingEvents(): Promise<EventItem[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/upcoming-events`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch upcoming events");
    }

    return await res.json();
  } catch (error) {
    console.error("Upcoming Events Error:", error);
    return [];
  }
}

export default async function RecentEvents() {
  const events = await getUpcomingEvents();

  return (
    <main className="bg-[#f6f8fa] px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e5f5f1] px-3 py-1 text-xs font-semibold text-[#079887]">
              <CalendarDays size={13} />
              Future Community Drives
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
              Upcoming Events
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              Discover community initiatives and join upcoming
              events to make a positive difference together.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0c998b] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#087f74]"
          >
            Explore All Events
          </Link>
        </div>

        {/* Event Count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">
            Explore Events
          </p>

          <p className="text-xs text-gray-500">
            {events.length} Events Found
          </p>
        </div>

        {/* Events Grid */}
        {events.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-20 text-center">
            <CalendarDays
              size={45}
              className="mx-auto mb-4 text-[#0c998b]"
            />

            <h3 className="text-xl font-bold text-gray-800">
              No Events Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Upcoming community events will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <Image
                    src={event.image || "/placeholder.jpg"}
                    alt={event.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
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
                  <h3 className="line-clamp-1 text-base font-bold text-gray-900">
                    {event.title}
                  </h3>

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

      </div>
    </main>
  );
}
