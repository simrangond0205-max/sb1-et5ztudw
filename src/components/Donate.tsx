import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Heart, CheckCircle } from 'lucide-react';

const amounts = [500, 1000, 2500, 5000, 10000];

export default function Donate() {
  const [selected, setSelected] = useState<number | null>(1000);
  const [custom, setCustom] = useState('');
  const [formData, setFormData] = useState({ donor_name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const amount = custom ? Number(custom) : selected;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;
    setSubmitting(true);
    await supabase.from('donations').insert({
      donor_name: formData.donor_name,
      email: formData.email,
      amount,
      message: formData.message,
    });
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ donor_name: '', email: '', message: '' });
      setCustom('');
      setSelected(1000);
    }, 3000);
  };

  return (
    <section id="donate" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-700 text-sm font-semibold rounded-full mb-4">
              Support Our Cause
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              Your Donation Can
              <span className="text-emerald-600"> Change Lives</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              100% of your donation goes directly to our programs. We believe in complete
              transparency -- every rupee is accounted for and every impact is measured.
            </p>

            <div className="space-y-4">
              {[
                { amount: 'Rs 500', impact: 'Provides school supplies for 5 children' },
                { amount: 'Rs 1,000', impact: 'Funds a health checkup camp for 20 people' },
                { amount: 'Rs 5,000', impact: 'Plants 50 trees in a community' },
                { amount: 'Rs 10,000', impact: 'Sponsors a child\'s education for 3 months' },
              ].map((item) => (
                <div key={item.amount} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Heart className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">{item.amount}</span>
                    <span className="text-gray-600"> -- {item.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                <p className="text-gray-600">
                  Your generous donation of Rs {amount?.toLocaleString()} will make a real
                  difference.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Make a Donation</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Amount
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {amounts.map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => {
                          setSelected(a);
                          setCustom('');
                        }}
                        className={`py-3 rounded-xl text-sm font-semibold transition-all ${
                          selected === a && !custom
                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                        }`}
                      >
                        Rs {a.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <input
                      type="number"
                      min="1"
                      placeholder="Or enter custom amount"
                      value={custom}
                      onChange={(e) => {
                        setCustom(e.target.value);
                        setSelected(null);
                      }}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.donor_name}
                    onChange={(e) => setFormData({ ...formData, donor_name: e.target.value })}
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
                    Message (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none"
                    placeholder="Leave a message of encouragement"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || !amount}
                  className="w-full py-3.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 disabled:opacity-50"
                >
                  {submitting
                    ? 'Processing...'
                    : `Donate Rs ${(amount || 0).toLocaleString()}`}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
