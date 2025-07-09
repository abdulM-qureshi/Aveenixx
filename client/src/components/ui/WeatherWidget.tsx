import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';

interface DateLocationData {
  date: string;
  time: string;
  location: string;
}

export default function WeatherWidget() {
  const [dateLocation, setDateLocation] = useState<DateLocationData | null>(null);

  // Format current date and time
  const formatDateTime = () => {
    const now = new Date();
    const date = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const time = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    return { date, time };
  };

  // Get user's location
  const getUserLocation = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      return data.city && data.region ? `${data.city}, ${data.region}` : 'Your Location';
    } catch (error) {
      console.error('Error getting location:', error);
      return 'Your Location';
    }
  };

  // Update date, time, and location
  const updateData = async () => {
    const { date, time } = formatDateTime();
    const location = await getUserLocation();
    
    setDateLocation({
      date,
      time,
      location
    });
  };

  // Update every minute
  useEffect(() => {
    updateData();
    const interval = setInterval(updateData, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  if (!dateLocation) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
        <span>Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 text-sm text-gray-700 dark:text-gray-300">
      {/* Date, Time, and Location */}
      <div className="flex items-center gap-2">
        <span className="font-medium">{dateLocation.date}</span>
        <span className="text-gray-500 dark:text-gray-400">•</span>
        <span>{dateLocation.time}</span>
        <span className="text-gray-500 dark:text-gray-400">•</span>
        <MapPin className="h-4 w-4 text-green-500" />
        <span>{dateLocation.location}</span>
      </div>
    </div>
  );
}