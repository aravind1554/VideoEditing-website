import { Check, Zap, Crown, Sparkles } from 'lucide-react';

export default function Pricing() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const plans = [
    {
      name: 'Lite',
      price: '₹99',
      icon: Sparkles,
      description: 'Perfect for Instagram Reels',
      features: [
        'Up to 60 seconds',
        'Basic cuts & transitions',
        'Trending audio sync',
        'Color correction',
        '24-hour delivery'
      ],
      gradient: 'from-gray-700 to-gray-800',
      popular: false
    },
    {
      name: 'Viral',
      price: '₹199',
      icon: Zap,
      description: 'Most Popular - For serious creators',
      features: [
        'Up to 3 minutes',
        'Advanced effects & transitions',
        'Motion graphics',
        'Professional color grading',
        'Sound effects & mixing',
        '12-hour delivery'
      ],
      gradient: 'from-cyan-600 to-blue-600',
      popular: true
    },
    {
      name: 'Storyteller',
      price: '₹299',
      icon: Crown,
      description: 'Premium YouTube content',
      features: [
        'Up to 10 minutes',
        'Cinematic storytelling',
        'Custom animations',
        'Advanced color grading',
        'Audio mastering',
        'Thumbnail design included',
        '24-hour delivery'
      ],
      gradient: 'from-blue-600 to-purple-600',
      popular: false
    }
  ];

  const addons = [
    { name: 'Subtitles/Captions', price: '₹49', icon: '📝' },
    { name: 'Motion Graphics Pack', price: '₹149', icon: '✨' },
    { name: 'Cinematic Grading', price: '₹99', icon: '🎨' },
    { name: 'Custom Intro/Outro', price: '₹199', icon: '🎬' }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
            Kya Chahiye?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              (Pricing)
            </span>
          </h2>
          <p className="text-xl text-gray-400">Clear pricing. No hidden charges. Just pure value. 💯</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-8 border-2 transition-all duration-300 transform hover:scale-105 ${
                  plan.popular
                    ? 'border-cyan-500 bg-gradient-to-br from-cyan-950/50 to-blue-950/50 shadow-[0_0_50px_rgba(34,211,238,0.3)]'
                    : 'border-gray-800 bg-gradient-to-br from-gray-900 to-gray-800 hover:border-gray-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
                      🔥 MOST POPULAR
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${plan.gradient} mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    {plan.price}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">per video</div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={scrollToContact}
                  className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg hover:shadow-cyan-500/50'
                      : 'bg-gray-800 hover:bg-gray-700'
                  }`}
                >
                  Choose Plan
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl font-black text-white mb-4 text-center">
            Extra Boosts 🚀
          </h3>
          <p className="text-gray-400 text-center mb-10">Level up your videos with these add-ons</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="bg-black/50 border border-gray-800 hover:border-cyan-500/50 rounded-2xl p-6 text-center transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-3">{addon.icon}</div>
                <h4 className="text-white font-bold mb-2">{addon.name}</h4>
                <div className="text-2xl font-bold text-cyan-400">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
