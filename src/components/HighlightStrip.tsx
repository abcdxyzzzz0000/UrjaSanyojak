import { CheckCircle2, TrendingUp, FileCheck, Users } from 'lucide-react';

const features = [
  {
    icon: CheckCircle2,
    title: 'Check your CBG potential',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    icon: TrendingUp,
    title: 'Calculate real income',
    gradient: 'from-sky-500 to-blue-600',
  },
  {
    icon: FileCheck,
    title: 'Get MNRE subsidy guidance',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    icon: Users,
    title: 'Join the national CBG network',
    gradient: 'from-teal-500 to-cyan-600',
  },
];

export const HighlightStrip = () => {
  return (
    <section className="py-16 bg-transparent relative overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 scroll-animate opacity-0">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            You're Already Part of the Solution
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="scroll-animate opacity-0 group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-full p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-white/30">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl"></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center scroll-animate opacity-0">
          <div className="inline-flex items-center gap-3 bg-white/70 backdrop-blur-md px-6 py-3 rounded-full border border-white/30 shadow-lg">
            <div className="flex -space-x-1">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-white animate-pulse"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 border-2 border-white animate-pulse delay-300"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white animate-pulse delay-600"></div>
            </div>
            <p className="text-sm font-medium text-gray-700">
              <span className="font-bold text-emerald-600">Fast, Free & Simple</span> — Join thousands of operators
            </p>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent"></div>
    </section>
  );
};
