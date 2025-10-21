import { Zap, MapPin, Leaf } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-transparent">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-200/20 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1000 1000">
          <path className="animate-draw-path" d="M 200,500 Q 300,300 500,400 T 800,500" stroke="#10b981" strokeWidth="2" fill="none" />
          <circle className="animate-bounce-slow" cx="200" cy="500" r="8" fill="#10b981" />
          <circle className="animate-bounce-slow delay-300" cx="500" cy="400" r="8" fill="#10b981" />
          <circle className="animate-bounce-slow delay-600" cx="800" cy="500" r="8" fill="#10b981" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
              <Leaf className="w-4 h-4" />
              <span>BiogasSangh Cluster Manager</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              <span 
                className="text-black font-extrabold animate-typewriter block"
                style={{ 
                  textShadow: '2px 2px 4px rgba(255,255,255,0.9), -2px -2px 4px rgba(255,255,255,0.9), 0 0 8px rgba(255,255,255,0.8)',
                  WebkitTextStroke: '1px rgba(0,0,0,0.1)'
                }}
              >
                UrjaSanyojak
              </span>
              <br />
              <span className="text-3xl lg:text-4xl text-black mt-2 block font-bold">
                Empowering India's CBG Revolution
              </span>
            </h1>

            <p className="text-xl text-black leading-relaxed font-semibold">
              Find Your Place in India's CBG Revolution—in 5 Minutes
            </p>

            <p className="text-lg text-black">
              Already running a biogas plant? Or planning one? UrjaSanyojak helps you instantly check your CBG potential, unlock subsidies, and connect to buyers—all on one map-powered platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Feasibility Check
                  <Zap className="w-5 h-5 animate-pulse" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-sky-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <button className="px-8 py-4 bg-white/90 backdrop-blur-md text-emerald-600 rounded-full font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-300 border-2 border-emerald-200 hover:border-emerald-400">
                Learn More
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white"></div>
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-bold text-gray-900">2,500+</span> operators already connected
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in-up delay-300">
            <div className="relative z-10">
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl animate-slide-in-right">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Active Plants</p>
                      <p className="text-2xl font-bold text-gray-900">1,247</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-sky-50 rounded-2xl animate-slide-in-right delay-200">
                    <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">CBG Produced Daily</p>
                      <p className="text-2xl font-bold text-gray-900">45.2 MT</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl animate-slide-in-right delay-400">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">CO₂ Saved (tons)</p>
                      <p className="text-2xl font-bold text-gray-900">1.2M</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Network Coverage</span>
                    <span className="text-sm font-semibold text-emerald-600">28 States</span>
                  </div>
                  <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full animate-progress" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-float opacity-80"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-emerald-400 to-sky-500 rounded-full animate-float delay-1000 opacity-60"></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-emerald-500 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-emerald-500 rounded-full animate-scroll-down"></div>
        </div>
      </div>
    </section>
  );
};
