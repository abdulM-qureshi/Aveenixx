import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b372?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80",
    rating: 5,
    text: "Amazing quality products and fast shipping! I've been shopping here for over a year and never disappointed.",
    location: "New York, NY"
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80",
    rating: 5,
    text: "Excellent customer service and the best prices I've found online. Highly recommend to everyone!",
    location: "San Francisco, CA"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80",
    rating: 5,
    text: "The website is easy to navigate and checkout is super smooth. Products arrived exactly as described.",
    location: "Austin, TX"
  },
  {
    id: 4,
    name: "David Park",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80",
    rating: 5,
    text: "Outstanding selection and quality. The tech products I ordered work perfectly. Will shop again!",
    location: "Seattle, WA"
  }
];

export default function TestimonialsCarousel() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const renderStars = (rating: number) => {
    return (
      <div className="flex text-yellow-400 mb-3">
        {[...Array(rating)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-800 py-12 mb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">What Our Customers Say</h2>
          <p className="text-gray-600 dark:text-gray-400">Over 50,000+ happy customers and counting</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="min-w-full px-4">
                  <div className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-lg text-center">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h4 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      {testimonial.location}
                    </p>
                    {renderStars(testimonial.rating)}
                    <p className="text-gray-700 dark:text-gray-300 text-lg italic">
                      "{testimonial.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentTestimonial 
                    ? 'bg-yellow-400' 
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center">
          <div>
            <div className="text-3xl font-bold text-yellow-500 mb-2">50K+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-yellow-500 mb-2">4.9/5</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-yellow-500 mb-2">99%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-yellow-500 mb-2">24/7</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Customer Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}