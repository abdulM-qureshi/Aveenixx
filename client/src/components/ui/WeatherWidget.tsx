import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';

interface DateLocationData {
  date: string;
  location: string;
}

export default function WeatherWidget() {
  const [dateLocation, setDateLocation] = useState<DateLocationData | null>(null);

  // Format current date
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

  // Get user's location from server API
  const getUserLocation = async () => {
    try {
      const response = await fetch('/api/location', {
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch location');
      }
      
      const data = await response.json();
      return data.location || 'Your Location';
    } catch (error) {
      console.error('Error getting location:', error);
      return 'Your Location';
    }
  };

  // Update date and location
  const updateData = async () => {
    const { date } = formatDate();
    const location = await getUserLocation();
    
    setDateLocation({
      date,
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
      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
        <span>Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center text-xs text-gray-600 dark:text-gray-300">
      {/* Date and Location */}
      <div className="flex items-center gap-1">
        <span className="font-medium text-xs">{dateLocation.date}</span>
        <MapPin className="h-3 w-3 text-green-500 ml-1" />
        <span className="text-xs">{dateLocation.location}</span>
      </div>
    </div>
  );
}