import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "I ran the calculator on my old 250-cow plant—turns out I can earn ₹18 lakh/year from CBG. Subsidy assistant helped me apply in 3 days.",
    name: "Sunita Devi",
    role: "Biogas Entrepreneur",
    location: "Madhya Pradesh",
    image: "/person1.jpg",
    fallbackGradient: "from-emerald-400 to-emerald-600",
  },
  {
    quote: "The national map showed me 8 buyers within 100km. I secured a 5-year contract at ₹56/kg—better than any local dealer offered.",
    name: "Rajesh Kumar",
    role: "CBG Plant Owner",
    location: "Uttar Pradesh",
    image: "/person2.jpg",
    fallbackGradient: "from-sky-400 to-sky-600",
  },
  {
    quote: "UrjaSanyojak's feasibility tool saved me ₹2 lakh in consultant fees. The ROI calculator was spot-on—my plant broke even in 18 months.",
    name: "Priya Sharma",
    role: "Dairy Farm Owner",
    location: "Gujarat",
    image: "/person3.jpg",
    fallbackGradient: "from-green-400 to-green-600",
  },
  {
    quote: "Before joining, I had no idea about MNRE subsidies. Now I'm getting ₹30 lakh support and connected with 3 equipment suppliers.",
    name: "Amit Patel",
    role: "New Entrepreneur",
    location: "Maharashtra",
    image: "/person4.jpg",
    fallbackGradient: "from-teal-400 to-teal-600",
  },
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handlePrev = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-transparent relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-sky-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-animate opacity-0">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-black font-semibold">
            Real results from real operators across India
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="scroll-animate opacity-0">
          <div className="relative">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full blur-2xl opacity-50"></div>

              <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-2xl flex items-center justify-center flex-shrink-0 transform rotate-6">
                    <Quote className="w-8 h-8 text-white" />
                  </div>
                </div>

                <blockquote className="text-2xl lg:text-3xl text-gray-800 font-medium leading-relaxed mb-10 italic">
                  <span className="text-emerald-500 text-4xl leading-none">"</span>
                  {currentTestimonial.quote}
                  <span className="text-emerald-500 text-4xl leading-none">"</span>
                </blockquote>

                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <img 
                        src={currentTestimonial.image}
                        alt={`${currentTestimonial.name} - ${currentTestimonial.role}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to gradient circle with initials if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const fallback = target.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                      <div 
                        className={`w-full h-full bg-gradient-to-br ${currentTestimonial.fallbackGradient} rounded-full flex items-center justify-center text-white font-bold text-xl absolute inset-0`}
                        style={{ display: 'none' }}
                      >
                        {currentTestimonial.name.charAt(0)}
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-xl">
                      {currentTestimonial.name}
                    </div>
                    <div className="text-gray-600 text-lg">
                      {currentTestimonial.role}
                    </div>
                    <div className="text-emerald-600 font-medium">
                      📍 {currentTestimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110 group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 transition-colors" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110 group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 transition-colors" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating && index !== currentIndex) {
                    setIsAnimating(true);
                    setCurrentIndex(index);
                    setTimeout(() => setIsAnimating(false), 500);
                  }
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-gradient-to-r from-emerald-500 to-sky-500'
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-emerald-50 to-sky-50 rounded-3xl p-8 md:p-12 scroll-animate opacity-0">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent mb-2">
                4.8/5
              </div>
              <div className="text-gray-600 font-medium">Average Rating</div>
              <div className="flex justify-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
            </div>

            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent mb-2">
                98%
              </div>
              <div className="text-gray-600 font-medium">Success Rate</div>
              <div className="text-sm text-gray-500 mt-2">Plants meeting targets</div>
            </div>

            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent mb-2">
                2,500+
              </div>
              <div className="text-gray-600 font-medium">Happy Operators</div>
              <div className="text-sm text-gray-500 mt-2">Across 28 states</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
