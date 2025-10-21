import { Link2, TrendingUp, HeartHandshake, Globe } from 'lucide-react';

const benefits = [
  {
    icon: Link2,
    title: 'Connect to Buyers',
    description: 'Access verified CBG buyers, OMCs, and industrial consumers. Get fair market prices and secure long-term contracts.',
    stats: '450+ Active Buyers',
  },
  {
    icon: TrendingUp,
    title: 'Benchmark Performance',
    description: 'Compare your plant efficiency, costs, and revenue with similar operations. Identify optimization opportunities instantly.',
    stats: '25% Avg. Improvement',
  },
  {
    icon: HeartHandshake,
    title: 'Access Support',
    description: 'Connect with government schemes, private investors, equipment suppliers, and technical experts all in one place.',
    stats: '₹120Cr+ Facilitated',
  },
  {
    icon: Globe,
    title: 'Join SAUBHAGYA',
    description: "Become part of India's national CBG mission. Contribute to energy security and rural development while earning carbon credits.",
    stats: '5Mt CBG Target',
  },
];

export const WhyJoin = () => {
  return (
    <section id="why-join" className="py-20 bg-transparent relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-2 h-2 bg-emerald-400 rounded-full animate-float"></div>
        <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-sky-400 rounded-full animate-float delay-1000"></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-green-400 rounded-full animate-float delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-4 h-4 bg-teal-400 rounded-full animate-float delay-3000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-animate opacity-0">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Join UrjaSanyojak?
          </h2>
          <p className="text-xl text-black max-w-3xl mx-auto font-semibold">
            More than a platform—your complete CBG ecosystem partner
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="scroll-animate opacity-0 group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-full bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-16 -translate-y-16"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                      {benefit.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      {benefit.description}
                    </p>

                    <div className="flex items-center gap-3">
                      <div className="h-px flex-1 bg-gradient-to-r from-emerald-200 to-transparent"></div>
                      <span className="text-sm font-bold text-emerald-600">
                        {benefit.stats}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-l from-sky-200 to-transparent"></div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="scroll-animate opacity-0">
          <div className="bg-gradient-to-r from-emerald-600 to-sky-600 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 space-y-4">
                <h3 className="text-3xl lg:text-4xl font-bold">
                  Ready to Transform Your CBG Business?
                </h3>
                <p className="text-emerald-50 text-lg">
                  Join thousands of operators building India's clean energy future
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button className="px-8 py-4 bg-white text-emerald-600 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2">
                  Get Started Free
                  <span className="text-2xl">→</span>
                </button>
                <p className="text-sm text-emerald-100 text-center">
                  No credit card required • 5-min setup
                </p>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white rounded-full opacity-10 animate-pulse"></div>
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-white rounded-full opacity-5 animate-pulse delay-1000"></div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 scroll-animate opacity-0">
          {[
            { value: '₹45Cr+', label: 'Revenue Generated' },
            { value: '2,500+', label: 'Active Operators' },
            { value: '28', label: 'States Covered' },
            { value: '1.2M', label: 'Tons CO₂ Saved' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
