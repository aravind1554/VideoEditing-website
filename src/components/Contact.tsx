import { useState } from 'react';
import { Send, CheckCircle, Instagram, Youtube } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    social_handle: '',
    video_type: '',
    contact: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { error: submitError } = await supabase
        .from('bookings')
        .insert([formData]);

      if (submitError) throw submitError;

      setSubmitted(true);
      setFormData({
        name: '',
        social_handle: '',
        video_type: '',
        contact: '',
        message: ''
      });

      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError('Oops! Something went wrong. Please try again.');
      console.error('Error submitting form:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <section id="contact" className="py-24 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-cyan-500 rounded-3xl p-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mb-6 animate-bounce">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-black text-white mb-4">Booking Received! 🎉</h3>
            <p className="text-gray-300 text-lg mb-6">
              We'll reach out to you within 2 hours. Get ready to go viral! 🚀
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold px-8 py-3 rounded-full transition-all"
            >
              Book Another Video
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
            Let's Collab! 🤝
          </h2>
          <p className="text-xl text-gray-400">
            Fill the form and let's create magic together
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 rounded-3xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-white font-semibold mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-black/50 border border-gray-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                placeholder="Rahul Kumar"
              />
            </div>

            <div>
              <label htmlFor="social_handle" className="block text-white font-semibold mb-2">
                Social Media Handle *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <Instagram className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-500 mx-2">/</span>
                  <Youtube className="w-5 h-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  id="social_handle"
                  name="social_handle"
                  required
                  value={formData.social_handle}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-gray-700 focus:border-cyan-500 rounded-xl pl-24 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                  placeholder="@yourhandle"
                />
              </div>
            </div>

            <div>
              <label htmlFor="video_type" className="block text-white font-semibold mb-2">
                Video Type *
              </label>
              <select
                id="video_type"
                name="video_type"
                required
                value={formData.video_type}
                onChange={handleChange}
                className="w-full bg-black/50 border border-gray-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
              >
                <option value="">Select video type</option>
                <option value="instagram-reel">Instagram Reel</option>
                <option value="youtube-short">YouTube Short</option>
                <option value="youtube-vlog">YouTube Vlog</option>
                <option value="product-review">Product Review</option>
                <option value="tutorial">Tutorial</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact" className="block text-white font-semibold mb-2">
                WhatsApp / Email *
              </label>
              <input
                type="text"
                id="contact"
                name="contact"
                required
                value={formData.contact}
                onChange={handleChange}
                className="w-full bg-black/50 border border-gray-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                placeholder="+91 98765 43210 or email@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-white font-semibold mb-2">
                Additional Details
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-black/50 border border-gray-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all resize-none"
                placeholder="Tell us about your video idea, preferred style, deadline, etc."
              ></textarea>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500 rounded-xl p-4">
                <p className="text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] disabled:hover:scale-100 disabled:hover:shadow-none flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Get My First Edit
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400 text-sm">
              Or reach out directly on WhatsApp:{' '}
              <a href="https://wa.me/9182681145" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                +91 9182681145
                +91 9866257979
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
