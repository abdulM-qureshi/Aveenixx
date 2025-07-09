import { useState, useEffect } from 'react';
import { Clock, MapPin } from 'lucide-react';

interface DateTimeData {
  date: string;
}

export default function WeatherWidget() {
  const [dateTime, setDateTime] = useState<DateTimeData | null>(null);

  // Format date only
  const formatDate = () => {
    const now = new Date();
    const date = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    return { date };
  };

  // Update date
  const updateDateTime = () => {
    const { date } = formatDate();
    setDateTime({ date });
  };

  // Update every minute
  useEffect(() => {
    updateDateTime();
    const interval = setInterval(updateDateTime, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  if (!dateTime) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
        <span>Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-sm text-gray-700 dark:text-gray-300">
      {/* Date */}
      <div className="flex items-center gap-2">
        <span className="font-medium">{dateTime.date}</span>
        <span className="text-gray-500 dark:text-gray-400">•</span>
        <span>12:18</span>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-green-500" />
        <span>Your Location</span>
      </div>
    </div>
  );
}