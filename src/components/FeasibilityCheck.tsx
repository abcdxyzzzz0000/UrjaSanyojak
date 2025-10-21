import { MapPin, ExternalLink } from 'lucide-react';

export const FeasibilityCheck = () => {
  return (
    <section id="feasibility" className="py-20 bg-gradient-to-br from-emerald-600/10 via-emerald-700/10 to-sky-700/10 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grid-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.1" />
              <stop offset="100%" stopColor="white" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          {[...Array(20)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * 50}
              y1="0"
              x2={i * 50}
              y2="1000"
              stroke="url(#grid-gradient)"
              strokeWidth="1"
            />
          ))}
          {[...Array(20)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={i * 50}
              x2="1000"
              y2={i * 50}
              stroke="url(#grid-gradient)"
              strokeWidth="1"
            />
          ))}
        </svg>

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl animate-pulse-slow delay-2000"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="scroll-animate opacity-0">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-black px-4 py-2 rounded-full text-sm font-medium mb-8">
            <MapPin className="w-4 h-4" />
            <span>India's First CBG Network Platform</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold text-black mb-6">
            Start Your Feasibility Check Now
          </h2>

          <p className="text-xl text-black mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
            Join the national CBG revolution. Get instant insights on your biogas potential, connect with buyers, and access government subsidies—all in one platform.
          </p>

          <div className="mb-12">
            <button className="group relative inline-flex items-center gap-3 px-12 py-6 bg-white text-emerald-600 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 overflow-hidden">
              <span className="relative z-10">Visit urjasanyojak.in</span>
              <ExternalLink className="relative z-10 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-sky-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 animate-ripple bg-white/30 rounded-full"></div>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-black font-semibold">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>100% Free</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>5-Minute Setup</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>No Credit Card</span>
            </div>
          </div>
        </div>

        <div className="mt-16 scroll-animate opacity-0 delay-300">
          <p className="text-sm text-black mb-6 font-medium">Supported by</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {['MNRE', 'GOBARdhan', 'SAUBHAGYA Mission', 'SATAT'].map((org, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/50 hover:bg-white/90 transition-all duration-300"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <span className="text-black font-semibold">{org}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 scroll-animate opacity-0 delay-600">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
            <div className="text-4xl font-bold text-black mb-2">2,500+</div>
            <div className="text-black font-medium">Registered Operators</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
            <div className="text-4xl font-bold text-black mb-2">₹45Cr+</div>
            <div className="text-black font-medium">Revenue Facilitated</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
            <div className="text-4xl font-bold text-black mb-2">28</div>
            <div className="text-black font-medium">States Covered</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};
