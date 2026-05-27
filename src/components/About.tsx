import { CheckCircle, Award, Users, TrendingUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const stats = [
  { icon: Users, value: '500+', label: 'Élèves formés' },
  { icon: Award, value: '95%', label: 'Taux de réussite' },
  { icon: TrendingUp, value: '10+', label: "Années d'expérience" },
];

const features = [
  'Moniteurs diplômés et expérimentés',
  'Véhicules récents et bien entretenus',
  'Suivi personnalisé de chaque élève',
  'Flexibilité des horaires de formation',
  'Tarifs compétitifs et transparents',
  'Ambiance conviviale et professionnelle',
];

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="apropos" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary-50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-60" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className={`relative ${isInView ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/9518019/pexels-photo-9518019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=700"
                alt="Apprentissage de la conduite"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-primary-700">5.0 ★</p>
                  <p className="text-gray-500 text-sm">Satisfaction client</p>
                </div>
              </div>
            </div>

            {/* Decorative shape */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-400/20 rounded-2xl -z-10" />
          </div>

          {/* Text side */}
          <div className={`space-y-8 ${isInView ? 'animate-slide-right' : 'opacity-0'}`}>
            <div>
              <span className="inline-block text-accent-600 font-semibold text-sm uppercase tracking-wider mb-4 bg-accent-50 px-4 py-1.5 rounded-full">
                À propos de nous
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-700 mb-6 tracking-tight leading-tight">
                L'excellence au service
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-600">
                  de votre réussite
                </span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Située au cœur de <strong className="text-gray-800">Vêdoko à Cotonou</strong>, SINAPI Auto École 
                est votre partenaire de confiance pour l'obtention de votre permis de conduire. 
                Notre équipe de moniteurs qualifiés vous accompagne tout au long de votre formation 
                avec sérieux et bienveillance.
              </p>
            </div>

            {/* Features list */}
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-100">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-6 h-6 text-accent-500 mx-auto mb-2" />
                  <p className="text-2xl sm:text-3xl font-extrabold text-primary-700">{stat.value}</p>
                  <p className="text-gray-500 text-xs sm:text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
