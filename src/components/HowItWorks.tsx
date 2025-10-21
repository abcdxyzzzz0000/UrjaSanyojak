import { Map, Gauge, Bot, ListChecks } from 'lucide-react';

const steps = [
  {
    icon: Map,
    title: 'See Your Plant on the National Map',
    description: 'Visualize your location and discover nearby biogas plants in real-time. Our interactive map shows the entire CBG ecosystem across India.',
    quote: 'There are 12 plants within 50 km of you—3 are already selling CBG.',
    color: 'emerald',
  },
  {
    icon: Gauge,
    title: 'Instant Feasibility Check',
    description: 'Get an immediate assessment of your CBG potential based on feedstock, location, and market demand. See your projected output in seconds.',
    quote: 'Your site shows 85% feasibility for 2 TPD CBG production.',
    color: 'sky',
  },
  {
    icon: Bot,
    title: 'Subsidy Assistant',
    description: 'Our AI-powered chatbot guides you through MNRE subsidies, GOBARdhan schemes, and state incentives. Get step-by-step application support.',
    quote: 'You qualify for ₹30 lakh capital subsidy under SATAT scheme.',
    color: 'green',
  },
  {
    icon: ListChecks,
    title: 'Track Your Journey',
    description: 'Monitor every stage from planning to production. Track permits, construction, commissioning, and sales milestones on one dashboard.',
    quote: 'Your plant is 67% complete—commissioning expected in 45 days.',
    color: 'teal',
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-transparent relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-sky-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-animate opacity-0">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 mb-6">Fast, Free & Simple</p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-24">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`scroll-animate opacity-0 flex flex-col lg:flex-row gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'
                  }`}
              >
                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 hover:rotate-3 transition-all duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-6xl font-bold text-gray-200">
                      {(index + 1).toString().padStart(2, '0')}
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-gray-900">
                    {step.title}
                  </h3>

                  <p className="text-lg text-black leading-relaxed font-medium">
                    {step.description}
                  </p>

                  <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border-l-4 border-emerald-500 shadow-lg">
                    <p className="text-gray-700 italic">"{step.quote}"</p>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative">
                    <div className={`bg-gradient-to-br from-${step.color}-100 to-${step.color}-50 rounded-3xl p-8 shadow-xl transform hover:scale-105 transition-all duration-300`}>
                      {index === 0 && (
                        <div className="space-y-4">
                          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-md overflow-hidden">
                            <img 
                              src="/step 1.png" 
                              alt="See Your Plant on the National Map - Interactive CBG Network Visualization"
                              className="w-full h-auto rounded-xl object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </div>
                      )}

                      {index === 1 && (
                        <div className="space-y-4">
                          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-md overflow-hidden">
                            <img 
                              src="/2nd.png" 
                              alt="Instant Feasibility Check - CBG Production Assessment Dashboard"
                              className="w-full h-auto rounded-xl object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </div>
                      )}

                      {index === 2 && (
                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-md">
                          <div className="space-y-4">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <Bot className="w-5 h-5 text-emerald-600" />
                              </div>
                              <div className="flex-1 bg-emerald-50 p-3 rounded-2xl rounded-tl-none">
                                <p className="text-sm text-gray-700">I found 3 applicable subsidies for your 500-cow dairy farm...</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3 justify-end">
                              <div className="flex-1 bg-sky-50 p-3 rounded-2xl rounded-tr-none">
                                <p className="text-sm text-gray-700">What documents do I need?</p>
                              </div>
                              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <span className="text-sm font-medium text-sky-600">You</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400">
                              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse delay-200"></div>
                              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse delay-400"></div>
                            </div>
                          </div>
                        </div>
                      )}

                      {index === 3 && (
                        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-md">
                          <div className="space-y-4">
                            {['Planning', 'Permits', 'Construction', 'Commissioning'].map((stage, i) => (
                              <div key={i} className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i < 3 ? 'bg-emerald-500' : 'bg-gray-200'}`}>
                                  {i < 3 ? (
                                    <span className="text-white text-sm">✓</span>
                                  ) : (
                                    <span className="text-gray-400 text-sm">{i + 1}</span>
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-gray-900">{stage}</div>
                                  <div className="mt-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full transition-all duration-1000"
                                      style={{ width: i < 2 ? '100%' : i === 2 ? '67%' : '0%' }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className={`absolute -z-10 inset-0 bg-gradient-to-br from-${step.color}-200 to-${step.color}-300 rounded-3xl transform rotate-3 opacity-20`}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
