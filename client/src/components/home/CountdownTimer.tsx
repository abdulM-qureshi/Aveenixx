import { useState, useEffect } from "react";

interface CountdownTimerProps {
  endTime?: Date;
  title?: string;
}

export default function CountdownTimer({ 
  endTime,
  title = "Flash Sale Ends In:"
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Use a stable end time - either prop or 24 hours from component mount
    const targetTime = endTime || new Date(Date.now() + 24 * 60 * 60 * 1000);
    
    const calculateTimeLeft = () => {
      const difference = targetTime.getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []); // Empty dependency array - only run once on mount

  return (
    <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-lg p-6 text-white">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-red-100 mb-4">Don't miss out on these amazing deals!</p>
        
        <div className="flex justify-center gap-4">
          <div className="bg-white bg-opacity-20 rounded-lg p-3 min-w-[70px]">
            <div className="text-2xl font-bold">{timeLeft.days}</div>
            <div className="text-sm opacity-90">Days</div>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 min-w-[70px]">
            <div className="text-2xl font-bold">{timeLeft.hours}</div>
            <div className="text-sm opacity-90">Hours</div>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 min-w-[70px]">
            <div className="text-2xl font-bold">{timeLeft.minutes}</div>
            <div className="text-sm opacity-90">Minutes</div>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-3 min-w-[70px]">
            <div className="text-2xl font-bold">{timeLeft.seconds}</div>
            <div className="text-sm opacity-90">Seconds</div>
          </div>
        </div>
        
        <div className="mt-4">
          <button className="bg-white text-red-500 font-bold py-2 px-6 rounded-full hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
}