import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Users, CheckCircle } from 'lucide-react';

const interests = [
  'Education & Tutoring',
  'Healthcare Support',
  'Environmental Conservation',
  'Community Outreach',
  'Event Coordination',
  'Fundraising',
  'Social Media & Marketing',
  'Administrative Support',
];

export default function Volunteer() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    interest_area: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await supabase.from('volunteers').insert(formData);
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ full_name: '', email: '', phone: '', interest_area: '', message: '' });
    }, 3000);
  };

  return (
    <section id="volunteer" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
              Join Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              Become a
              <span className="text-emerald-600"> Volunteer</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Your time and skills can create lasting change. Join our network of 200+ volunteers
              who are making a difference every day.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { title: 'Flexible Hours', desc: 'Contribute on your own schedule' },
                { title: 'Remote Options', desc: 'Help from anywhere in the world' },
                { title: 'Training Provided', desc: 'No experience necessary' },
                { title: 'Community', desc: 'Join a supportive network' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="relative rounded-2xl overflow-hidden h-64">
              <img
                src="https://images.pexels.com/photos/6647037/pexels-photo-6647037.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Volunteers working together"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-400" />
                <span className="text-white font-semibold text-sm">
                  200+ Active Volunteers
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome Aboard!</h3>
                <p className="text-gray-600">
                  Thank you for volunteering. Our team will reach out to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-gray-900">Volunteer Application</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Area of Interest
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {interests.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => setFormData({ ...formData, interest_area: interest })}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-left ${
                          formData.interest_area === interest
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Why do you want to volunteer? (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none"
                    placeholder="Tell us about your motivation"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/25 disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
