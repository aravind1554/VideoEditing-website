import { Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-6 py-2 mb-8 animate-pulse">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 font-semibold text-sm">Trusted by 500+ Creators</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          <span className="text-white">Stop Losing Views to</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse">
            Boring Edits.
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-4 font-medium">
          Viral-ready Reels & Vlogs starting at just <span className="text-cyan-400 font-bold">₹99</span>
        </p>

        <p className="text-lg md:text-xl text-gray-400 mb-12">
          We edit, you grow. 🚀
        </p>

        <button
          onClick={scrollToContact}
          className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-lg px-10 py-5 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]"
        >
          <span>Get My First Edit</span>
          <Sparkles className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300" />
        </button>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl md:text-4xl font-black text-cyan-400 mb-2">24hrs</div>
            <div className="text-sm text-gray-400">Delivery</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-cyan-400 mb-2">500+</div>
            <div className="text-sm text-gray-400">Happy Creators</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-cyan-400 mb-2">10M+</div>
            <div className="text-sm text-gray-400">Views Generated</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}
