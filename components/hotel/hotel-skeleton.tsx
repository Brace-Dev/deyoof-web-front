export function HotelSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4 animate-pulse">
      {/* Hotel Info Skeleton */}
      <div className="lg:col-span-1 space-y-4 bg-white p-4 rounded-md shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gray-200 rounded-full" />
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
        <div className="w-full h-48 bg-gray-200 rounded-lg" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-1/3" />
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="h-3 bg-gray-200 rounded w-full" />
        </div>
      </div>

      {/* Rooms List Skeleton */}
      <div className="hidden md:block lg:col-span-3 bg-white rounded-md shadow space-y-4 p-4">
        <div className="h-6 bg-gray-200 rounded w-48 mb-6" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex gap-4 border border-gray-100 p-4 rounded-xl">
            <div className="w-64 h-48 bg-gray-200 rounded-xl" />
            <div className="flex-1 space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/2" />
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="space-y-2 pt-4">
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}