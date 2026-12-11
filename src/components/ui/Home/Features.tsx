"use client";

import {
  CalendarDays,
  Users,
  HeartHandshake,
  UserCheck,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Easy Event Management",
    description:
      "Create, manage and organize community events easily. Bring people together through meaningful activities.",
  },
  {
    icon: Users,
    title: "Community Engagement",
    description:
      "Connect with people in your community and build stronger relationships through shared experiences.",
  },
  {
    icon: HeartHandshake,
    title: "Social Contribution",
    description:
      "Make a positive impact on society by participating in social work and helping people in need.",
  },
  {
    icon: UserCheck,
    title: "Volunteer Participation",
    description:
      "Join different community events, volunteer your time and become a part of positive change.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">
            What We Offer
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Everything You Need to Build a Stronger Community
          </h2>

          <p className="text-gray-500 mt-4 leading-7">
            Discover powerful features that help you connect, participate
            and make a meaningful difference in your community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group border border-gray-100 rounded-2xl p-7 bg-white hover:border-green-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500 leading-7 text-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}