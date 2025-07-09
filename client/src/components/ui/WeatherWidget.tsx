import { MapPin } from 'lucide-react';

export default function WeatherWidget() {
  return (
    <div className="flex items-center gap-4 text-sm text-gray-700 dark:text-gray-300">
      {/* Date and Location */}
      <div className="flex items-center gap-2">
        <span className="font-medium">Wednesday, July 9, 2025</span>
        <span className="text-gray-500 dark:text-gray-400">•</span>
        <span>12:18</span>
        <span className="text-gray-500 dark:text-gray-400">•</span>
        <MapPin className="h-4 w-4 text-green-500" />
        <span>Your Location</span>
      </div>
    </div>
  );
}