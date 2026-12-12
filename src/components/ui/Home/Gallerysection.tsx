
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface EventItem {
  _id: string;
  title: string;
  image: string;
  eventType: string;
  location: string;
  eventDate: string;
}

export default function GallerySection() {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/completed-events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <section className="bg-white py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-green-600 font-semibold mb-2">
            OUR MEMORIES
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Community Gallery
          </h2>

          <p className="text-gray-500 mt-3">
            Memories of our completed community events.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event._id}
              className="group overflow-hidden rounded-xl border border-gray-100 shadow-sm"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <p className="text-sm text-green-600 font-medium">
                  {event.eventType}
                </p>

                <h3 className="text-lg font-bold text-gray-800 mt-1">
                  {event.title}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  {event.location}
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  {event.eventDate}
                </p>
              </div>
            </div>
          ))}
        </div>

        {events.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No completed events available yet.
          </p>
        )}

      </div>
    </section>
  );
}
