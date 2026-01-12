import { Play, TrendingUp } from 'lucide-react';

export default function Portfolio() {
  const portfolioItems = [
    {
      type: 'Short-form Reels',
      items: [
        { title: 'Comedy Reel', views: '2.3M', thumb: 'https://images.pexels.com/photos/1144256/pexels-photo-1144256.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { title: 'Tech Review', views: '890K', thumb: 'https://images.pexels.com/photos/1476321/pexels-photo-1476321.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { title: 'Dance Challenge', views: '1.5M', thumb: 'https://images.pexels.com/photos/3799821/pexels-photo-3799821.jpeg?auto=compress&cs=tinysrgb&w=800' },
      ]
    },
    {
      type: 'YouTube Long-form',
      items: [
        { title: 'Travel Vlog', views: '450K', thumb: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { title: 'Product Review', views: '680K', thumb: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800' },
        { title: 'Tutorial Video', views: '920K', thumb: 'https://images.pexels.com/photos/4050320/pexels-photo-4050320.jpeg?auto=compress&cs=tinysrgb&w=800' },
      ]
    }
  ];

  return (
    <section className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Portfolio
            </span>
            {' '}That Speaks
          </h2>
          <p className="text-xl text-gray-400">Dekho, Samjho, Book Karo 🎬</p>
        </div>

        <div className="space-y-16">
          {portfolioItems.map((section) => (
            <div key={section.type}>
              <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-8 flex items-center gap-3">
                <TrendingUp className="w-8 h-8" />
                {section.type}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {section.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="aspect-[9/16] md:aspect-video overflow-hidden">
                      <img
                        src={item.thumb}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.8)]">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h4 className="text-white font-bold text-xl mb-2">{item.title}</h4>
                      <div className="flex items-center gap-2">
                        <div className="bg-cyan-500/20 border border-cyan-500/50 rounded-full px-4 py-1">
                          <span className="text-cyan-400 font-semibold text-sm">{item.views} views</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
