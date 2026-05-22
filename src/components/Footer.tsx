import { Heart, Mail, Phone, MapPin } from 'lucide-react';

const quickLinks = [
  { label: 'Impact', href: '#impact' },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'Donate', href: '#donate' },
  { label: 'Volunteer', href: '#volunteer' },
  { label: 'Testimonials', href: '#testimonials' },
];

const programs = [
  'Education for All',
  'Green Earth Initiative',
  'Rural Health Camps',
  'Clean Water Access',
  'Shelter & Housing',
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">InAmigos Foundation</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Dedicated to uplifting underserved communities through education, healthcare, and
              sustainable development since 2018.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-emerald-400" />
                contact@inamigos.org
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-emerald-400" />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-emerald-400" />
                New Delhi, India
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Our Programs</h4>
            <ul className="space-y-2">
              {programs.map((p) => (
                <li key={p}>
                  <span className="text-sm text-gray-400">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to our newsletter for the latest updates on our campaigns and impact.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; 2026 InAmigos Foundation. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Made with <Heart className="w-3 h-3 inline text-emerald-500 fill-emerald-500" /> for a
            better world
          </p>
        </div>
      </div>
    </footer>
  );
}
