
import { Mail, Send, Lock } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-[#f6f8fa] px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-green-100 bg-gradient-to-br from-[#e5faf2] via-white to-[#e8fbf5] px-5 py-14 text-center shadow-sm md:px-12 md:py-20">

          <div className="relative z-10 mx-auto max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-5 py-2 text-sm font-semibold text-[#05893E]">
              <Mail size={18} />
              Stay Connected
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
              Be Part of Our{" "}
              <span className="text-[#05893E]">
                Community
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 md:text-lg">
              Stay updated with upcoming events, community activities
              and opportunities to make a difference.
            </p>

            <form className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-4">
                <Mail className="shrink-0 text-gray-400" size={21} />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-8 py-4 font-semibold text-white transition hover:bg-green-600"
              >
                <Send size={18} />
                Subscribe
              </button>
            </form>

            <p className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500 md:text-sm">
              <Lock size={15} />
              Your information is safe with us.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
