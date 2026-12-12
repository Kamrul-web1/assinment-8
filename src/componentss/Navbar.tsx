
"use client";

import { toast } from "sonner";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarHeart,
  PlusCircle,
  CalendarCheck,
  Users,
  LogOut,
  ChevronDown,
  UserRound,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import ThemeToggle from "./ThemTogo";

const Navbar = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleLogout = async () => {
    await authClient.signOut();
    setOpen(false);
    toast.success("Logout successful");
    router.push("/login");
    router.refresh();
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex h-[72px] items-center justify-between gap-3">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-emerald-700 p-2 rounded-xl">
              <CalendarHeart size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-900">
                EventSphere
              </h1>
              <p className="hidden sm:block text-[11px] text-slate-500">
                Community Together
              </p>
            </div>
          </Link>

          {/* Upcoming Events */}
          <div className="flex-1 flex justify-center">
            <Link
              href="/upcoming-events"
              className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 transition whitespace-nowrap"
            >
              <CalendarCheck size={17} className="text-emerald-700" />
              <span>Upcoming Events</span>
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center justify-end gap-3 sm:gap-4">

            {/* Theme Toggle */}
            <ThemeToggle/> 

            {/* Login */}
            {!isPending && !user && (
              <Link
                href="/login"
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
              >
                Login
              </Link>
            )}

            {/* Profile */}
            {!isPending && user && (
              <div className="relative">

                <button
                  onClick={() => setOpen(!open)}
                  title={user.name || "User"}
                  className="flex items-center gap-2 rounded-full hover:bg-gray-50 p-1 transition"
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile"}
                      className="w-9 h-9 rounded-full object-cover border-2 border-emerald-600"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center">
                      <UserRound size={21} className="text-emerald-700" />
                    </div>
                  )}

                  <ChevronDown size={16} className="text-slate-500" />
                </button>

                {/* Profile Dropdown */}
                {open && (
                  <div className="absolute right-0 top-12 w-60 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden">

                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-semibold text-slate-800 text-sm">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {user.email}
                      </p>
                    </div>

                    <div className="p-2">
                      <Link
                        href="/create-event"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
                      >
                        <PlusCircle size={18} />
                        Create Event
                      </Link>

                      <Link
                        href="/manage-events"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
                      >
                        <CalendarCheck size={18} />
                        Manage Events
                      </Link>

                      <Link
                        href="/joined-events"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
                      >
                        <Users size={18} />
                        Joined Events
                      </Link>
                    </div>

                    <div className="border-t border-gray-100 p-2">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>

                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
