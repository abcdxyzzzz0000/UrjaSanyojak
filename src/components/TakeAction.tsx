import { Factory, Sparkles, ArrowRight } from 'lucide-react';

export const TakeAction = () => {
  return (
    <section className="py-20 bg-white/10 relative overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 scroll-animate opacity-0">
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4">
            Take 5 Minutes.
            <br />
            <span 
              className="text-emerald-600 font-black text-5xl lg:text-6xl"
              style={{ 
                textShadow: '4px 4px 8px rgba(255,255,255,1), -4px -4px 8px rgba(255,255,255,1), 0 0 16px rgba(255,255,255,0.9), 0 0 32px rgba(16,185,129,0.5)',
                WebkitTextStroke: '2px rgba(255,255,255,0.8)',
                filter: 'contrast(1.3) brightness(1.2) saturate(1.3)',
                letterSpacing: '0.02em'
              }}
            >
              Change Your Project's Future.
            </span>
          </h2>
          <p className="text-xl text-black max-w-3xl mx-auto font-semibold">
            Whether you're running an existing plant or planning a new one, discover your true CBG potential today
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="scroll-animate opacity-0 order-2 lg:order-1 space-y-6">
            <div className="group bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Factory className="w-7 h-7 text-white" />
                </div>
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                  Existing Plants
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Check Upgrade Potential
              </h3>

              <p className="text-emerald-50 mb-6 leading-relaxed">
                Already operating? Find out if you can increase production, reduce costs, or qualify for new subsidies. Benchmark against similar plants.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-emerald-50">Production optimization analysis</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-emerald-50">New subsidy eligibility check</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-emerald-50">Connect with new buyers</span>
                </div>
              </div>

              <button className="w-full bg-white text-emerald-600 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:gap-4">
                Analyze My Plant
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="group bg-gradient-to-br from-sky-500 to-sky-600 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                  New Projects
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Validate Site Instantly
              </h3>

              <p className="text-sky-50 mb-6 leading-relaxed">
                Planning a new plant? Get instant feasibility results based on feedstock availability, market demand, and infrastructure. Make data-driven decisions.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sky-50">Feedstock availability mapping</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sky-50">Revenue & ROI projections</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">✓</span>
                  </div>
                  <span className="text-sky-50">Complete subsidy roadmap</span>
                </div>
              </div>

              <button className="w-full bg-white text-sky-600 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:gap-4">
                Check Feasibility
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="scroll-animate opacity-0 order-1 lg:order-2">
            <div className="relative">
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">Dashboard Preview</span>
                    <span className="flex items-center gap-2 text-xs text-emerald-600">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                      Live Data
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">CBG Production</span>
                      <span className="text-2xl font-bold text-emerald-600">2.4 TPD</span>
                    </div>
                    <div className="h-2 bg-emerald-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full animate-progress" style={{ width: '78%' }}></div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-sky-50 to-sky-100 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">Revenue Potential</span>
                      <span className="text-2xl font-bold text-sky-600">₹18L/year</span>
                    </div>
                    <div className="h-2 bg-sky-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-sky-500 to-sky-600 rounded-full animate-progress delay-300" style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">Subsidy Eligible</span>
                      <span className="text-2xl font-bold text-green-600">₹30L</span>
                    </div>
                    <div className="h-2 bg-green-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full animate-progress delay-600" style={{ width: '85%' }}></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-gray-50 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-gray-900 mb-1">12</div>
                      <div className="text-xs text-gray-500">Nearby Plants</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-gray-900 mb-1">5</div>
                      <div className="text-xs text-gray-500">Active Buyers</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -z-10 inset-0 bg-gradient-to-br from-emerald-200 to-sky-200 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="absolute -z-20 inset-0 bg-gradient-to-br from-sky-200 to-green-200 rounded-3xl transform -rotate-6 opacity-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
