import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Volunteer since 2021',
    quote:
      'Volunteering with InAmigos has been the most fulfilling experience of my life. Seeing the smiles on children\'s faces when they receive their school kits -- that\'s priceless.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'Monthly Donor',
    quote:
      'I trust InAmigos because they show exactly where my money goes. The transparency reports give me confidence that every rupee is making an impact.',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
  {
    name: 'Ananya Patel',
    role: 'Community Beneficiary',
    quote:
      'The health camp InAmigos organized in our village changed everything. My mother got diagnosed early and received treatment she couldn\'t afford otherwise.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
  {
    name: 'Dr. Vikram Singh',
    role: 'Healthcare Volunteer',
    quote:
      'As a doctor, I wanted to give back. InAmigos gave me the platform to reach communities that truly need medical care. The organization is incredibly well-run.',
    image: 'https://images.pexels.com/photos/5327992/pexels-photo-5327992.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 text-sm font-semibold rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Voices of Impact
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from the people whose lives have been touched by our work -- volunteers, donors,
            and community members alike.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="w-8 h-8 text-emerald-200 mb-4" />
              <p className="text-gray-700 leading-relaxed mb-6 text-sm sm:text-base">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-2 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
