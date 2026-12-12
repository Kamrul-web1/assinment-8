
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4">
      <div className="w-full max-w-lg text-center">

        <h1 className="text-8xl font-extrabold text-green-600">
          404
        </h1>

        <h2 className="mt-5 text-3xl font-bold text-gray-900">
          Page Not Found!
        </h2>

        <p className="mt-3 text-gray-500">
          Sorry, the page you are looking for
          does not exist or has been moved.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-white transition hover:bg-green-700"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}
