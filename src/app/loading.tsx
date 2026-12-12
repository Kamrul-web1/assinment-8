
export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8fafc]">
      
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-gray-200 border-t-green-600"></div>
        
        <div className="h-4 w-4 rounded-full bg-green-600"></div>
      </div>

      <h2 className="mt-6 text-xl font-bold text-gray-800">
        Loading...
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Please wait while we prepare everything for you.
      </p>

    </div>
  );
}
