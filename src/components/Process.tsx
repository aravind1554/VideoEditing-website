import { Upload, Wand2, Rocket } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: '1',
      title: 'Send Footage',
      description: 'Upload your raw clips via Google Drive, WeTransfer, or WhatsApp',
      icon: Upload,
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      number: '2',
      title: 'I Edit Magic',
      description: 'Sit back while we transform your footage into viral-worthy content',
      icon: Wand2,
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '3',
      title: 'You Go Viral',
      description: 'Get your polished video delivered and watch the views roll in',
      icon: Rocket,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section className="py-24 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-black to-black"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
            Kaise Kaam Karta Hai?
          </h2>
          <p className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-bold">
            Simple 3-Step Process 🎯
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative">
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-24 left-[60%] w-[80%] h-1 bg-gradient-to-r from-cyan-500/50 to-transparent z-0"></div>
                )}

                <div className="relative z-10 text-center group">
                  <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${step.color} mb-6 shadow-[0_0_30px_rgba(34,211,238,0.5)] group-hover:shadow-[0_0_50px_rgba(34,211,238,0.8)] transition-all duration-300 transform group-hover:scale-110`}>
                    <Icon className="w-12 h-12 text-white" />
                  </div>

                  <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 group-hover:border-cyan-500/50 rounded-2xl p-8 transition-all duration-300 transform group-hover:scale-105">
                    <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-500 mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </div>

                {idx < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-6">
                    <div className="w-1 h-12 bg-gradient-to-b from-cyan-500 to-transparent"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-8">
            <p className="text-2xl font-bold text-white mb-2">
              Average Turnaround: <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">12-24 hours</span>
            </p>
            <p className="text-gray-400">Fast, reliable, and always on time ⚡</p>
          </div>
        </div>
      </div>
    </section>
  );
}
