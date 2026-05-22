import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { TreePine, BookOpen, Heart, Droplets, ArrowRight, CheckCircle } from 'lucide-react';

const campaigns = [
  {
    id: 'green-earth',
    icon: TreePine,
    title: 'Green Earth Initiative',
    description:
      'A massive tree-planting drive across 15 communities. We aim to plant 50,000 trees by 2027 to combat climate change and restore green cover.',
    status: 'Active',
    image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=600',
    progress: 65,
    goal: '50,000 trees',
    raised: '32,500 trees',
  },
  {
    id: 'education-for-all',
    icon: BookOpen,
    title: 'Education for All',
    description:
      'Providing free tutoring, scholarships, and school supplies to underprivileged children. Every child deserves access to quality education.',
    status: 'Active',
    image: 'https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=600',
    progress: 80,
    goal: '2,000 students',
    raised: '1,600 students',
  },
  {
    id: 'health-camps',
    icon: Heart,
    title: 'Rural Health Camps',
    description:
      'Bringing free medical consultations, medicines, and health awareness to remote villages with limited healthcare access.',
    status: 'Active',
    image: 'https://images.pexels.com/photos/668295/pexels-photo-668295.jpeg?auto=compress&cs=tinysrgb&w=600',
    progress: 45,
    goal: '100 camps',
    raised: '45 camps',
  },
  {
    id: 'clean-water',
    icon: Droplets,
    title: 'Clean Water Access',
    description:
      'Installing water purification systems and borewells in communities that lack access to safe drinking water.',
    status: 'Upcoming',
    image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=600',
    progress: 20,
    goal: '30 villages',
    raised: '6 villages',
  },
];

export default function Campaigns() {
  const [signupModal, setSignupModal] = useState<string | null>(null);
  const [formData, setFormData] = useState({ full_name: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupModal) return;
    setSubmitting(true);
    const campaign = campaigns.find((c) => c.id === signupModal);
    await supabase.from('campaign_signups').insert({
      campaign_name: campaign?.title ?? signupModal,
      ...formData,
    });
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSignupModal(null);
      setSubmitted(false);
      setFormData({ full_name: '', email: '', phone: '' });
    }, 2000);
  };

  return (
    <section id="campaigns" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-semibold rounded-full mb-4">
            Our Campaigns
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Campaigns That Matter
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join our ongoing campaigns and be part of the change. Every contribution, big or small,
            makes a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span
                  className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    campaign.status === 'Active'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {campaign.status}
                </span>
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <campaign.icon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{campaign.title}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {campaign.description}
                </p>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-500">Progress</span>
                    <span className="font-semibold text-gray-900">{campaign.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000"
                      style={{ width: `${campaign.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{campaign.raised}</span>
                    <span>Goal: {campaign.goal}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSignupModal(campaign.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-colors group/btn"
                >
                  Join This Campaign
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {signupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">You're In!</h3>
                <p className="text-gray-600">Thank you for joining. We'll be in touch soon.</p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Join Campaign</h3>
                <p className="text-sm text-gray-500 mb-6">
                  {campaigns.find((c) => c.id === signupModal)?.title}
                </p>
                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.full_name}
                      onChange={(e) =>
                        setFormData({ ...formData, full_name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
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
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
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
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSignupModal(null)}
                      className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 px-4 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition disabled:opacity-50"
                    >
                      {submitting ? 'Signing up...' : 'Sign Up'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
