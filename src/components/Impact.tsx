import { GraduationCap, Stethoscope, TreePine, Home, BookOpen, Utensils } from 'lucide-react';

const impacts = [
  {
    icon: GraduationCap,
    stat: '1,200+',
    title: 'Students Educated',
    description: 'Free tutoring, scholarships, and school supplies for children in underserved areas.',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Stethoscope,
    stat: '3,500+',
    title: 'Health Checkups',
    description: 'Regular medical camps providing free consultations and essential medicines.',
    color: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
  {
    icon: TreePine,
    stat: '10,000+',
    title: 'Trees Planted',
    description: 'Reforestation drives and environmental awareness campaigns across communities.',
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    icon: Home,
    stat: '85',
    title: 'Homes Built',
    description: 'Shelter projects for families displaced by natural disasters and poverty.',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    icon: BookOpen,
    stat: '50+',
    title: 'Libraries Created',
    description: 'Community libraries stocked with books to foster a culture of reading and learning.',
    color: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    icon: Utensils,
    stat: '25,000+',
    title: 'Meals Served',
    description: 'Nutrition programs ensuring no child goes to bed hungry in our communities.',
    color: 'from-teal-500 to-emerald-500',
    bg: 'bg-teal-50',
    iconColor: 'text-teal-600',
  },
];

export default function Impact() {
  return (
    <section id="impact" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full mb-4">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Real Change, Real Numbers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Every number represents a life touched, a community uplifted, and a future transformed.
            Here is the impact we have made together.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {impacts.map((item) => (
            <div
              key={item.title}
              className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className={`w-6 h-6 ${item.iconColor}`} />
              </div>
              <div className={`text-3xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-1`}>
                {item.stat}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
