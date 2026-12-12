
export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8fafc]">

      {/* Animated Loader */}
      <div className="relative flex h-24 w-24 items-center justify-center">

        <div className="absolute h-24 w-24 animate-ping rounded-full border border-green-500 opacity-20" />

        <div className="absolute h-16 w-16 animate-pulse rounded-full bg-green-500/10" />

        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-green-600 shadow-lg shadow-green-600/30">
          <span className="text-2xl font-bold text-white">E</span>
        </div>

      </div>

      {/* Text */}
      <h2 className="mt-8 text-xl font-bold tracking-wide text-gray-800">
        EventSphere
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Bringing Communities Together...
      </p>

      {/* Loading Dots */}
      <div className="mt-6 flex items-center gap-2">
        <span className="h-2 w-2 animate-bounce rounded-full bg-green-600" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-green-600 [animation-delay:150ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-green-600 [animation-delay:300ms]" />
      </div>

    </div>
  );
}
